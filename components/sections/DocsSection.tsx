"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { docMajors, type DocMajor, type LocalizedText } from "@/lib/docs-data"
import {
  BookOpen,
  Globe,
  Layers,
  Server,
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react"

function resolveText(value: LocalizedText, language: "en" | "km"): string {
  return typeof value === "string" ? value : value[language]
}

function toDrivePreviewUrl(urlOrIframe: string): string {
  const srcMatch = urlOrIframe.match(/src=["']([^"']+)["']/i)
  const rawUrl = srcMatch?.[1] ?? urlOrIframe.trim()
  const driveMatch = rawUrl.match(/\/file\/d\/([^/]+)/)
  if (driveMatch?.[1]) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`
  }
  return rawUrl.replace(/\/view(\?.*)?$/, "/preview")
}

const majorIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "fundamental-web-dev": Globe,
  "modern-frontend-web": Layers,
  "backend-web-dev": Server,
}

export function DocsSection() {
  const { language, t } = useLanguage()
  const [activeSlug, setActiveSlug] = useState<string>(docMajors[0].slug)
  const [searchQuery, setSearchQuery] = useState("")

  const activeIndex = useMemo(
    () => docMajors.findIndex((m) => m.slug === activeSlug),
    [activeSlug]
  )
  const activeMajor: DocMajor = docMajors[activeIndex] ?? docMajors[0]

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return activeMajor.chapters
    return activeMajor.chapters.filter((ch) => {
      const titleText =
        typeof ch.title === "string"
          ? ch.title
          : `${ch.title.en} ${ch.title.km}`
      const subtitleText =
        typeof ch.subtitle === "string"
          ? ch.subtitle
          : `${ch.subtitle.en} ${ch.subtitle.km}`
      return (
        titleText.toLowerCase().includes(q) ||
        subtitleText.toLowerCase().includes(q)
      )
    })
  }, [activeMajor, searchQuery])

  const handleSelectMajor = (slug: string) => {
    setActiveSlug(slug)
    setSearchQuery("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const prevMajor = activeIndex > 0 ? docMajors[activeIndex - 1] : null
  const nextMajor =
    activeIndex < docMajors.length - 1 ? docMajors[activeIndex + 1] : null

  const ActiveIcon = majorIcons[activeMajor.slug] ?? BookOpen

  return (
    <section className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs sm:text-sm font-medium border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
          >
            <BookOpen className="w-3.5 h-3.5 mr-1.5 inline" />
            {t.docs.badge}
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent pb-1">
            {t.docs.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {t.docs.subtitle}
          </p>

          {/* Search Input */}
          <div className="relative max-w-md mx-auto mt-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.docs.searchPlaceholder}
              className="pl-10 bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-700 rounded-xl shadow-sm"
            />
          </div>
        </div>

        {/* Mobile / Tablet Major Selector */}
        <div className="lg:hidden mb-6 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 min-w-max">
            {docMajors.map((major) => {
              const Icon = majorIcons[major.slug] ?? BookOpen
              const isSelected = major.slug === activeMajor.slug
              return (
                <button
                  key={major.slug}
                  onClick={() => handleSelectMajor(major.slug)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${isSelected
                    ? `bg-gradient-to-r ${major.gradient} text-white border-transparent shadow-md`
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-500/40"
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{major.title[language]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Layout: Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-4">
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.docs.majorsLabel}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {docMajors.map((major) => {
                  const Icon = majorIcons[major.slug] ?? BookOpen
                  const isSelected = major.slug === activeMajor.slug
                  return (
                    <button
                      key={major.slug}
                      onClick={() => handleSelectMajor(major.slug)}
                      className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${isSelected
                        ? `bg-gradient-to-r ${major.gradient} text-white shadow-md`
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80"
                        }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="text-sm font-semibold truncate">
                          {major.title[language]}
                        </span>
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${isSelected
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                          }`}
                      >
                        {major.chapters.length}
                      </span>
                    </button>
                  )
                })}
              </CardContent>
            </Card>
          </aside>

          {/* Documentation Content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Active Major Banner */}
            <Card className="overflow-hidden border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md">
              <div className={`h-2 w-full bg-gradient-to-r ${activeMajor.gradient}`} />
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${activeMajor.gradient} text-white flex items-center justify-center shadow-md`}
                    >
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {activeMajor.title[language]}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeMajor.chapters.length} {t.docs.chaptersLabel}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={activeMajor.badgeColor}>
                    {activeMajor.level[language]}
                  </Badge>
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeMajor.description[language]}
                </p>
              </CardContent>
            </Card>

            {/* Course Chapters */}
            <Card className="border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {t.docs.chaptersLabel}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {filteredChapters.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
                    {t.docs.noResults}
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredChapters.map((ch, idx) => {
                      const hasLink = Boolean(ch.driveUrl && ch.driveUrl.trim())
                      const chapterTitle = resolveText(ch.title, language)
                      const chapterSubtitle = resolveText(ch.subtitle, language)
                      return (
                        <Card
                          key={`${chapterTitle}-${idx}`}
                          className="border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 overflow-hidden flex flex-col"
                        >
                          <CardHeader className="p-3.5 pb-2.5 flex flex-row items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800">
                            <div className="min-w-0">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                {chapterTitle}
                              </span>
                              <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                                {chapterSubtitle}
                              </CardTitle>
                            </div>
                            {!hasLink && (
                              <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
                                {t.docs.comingSoon}
                              </span>
                            )}
                          </CardHeader>
                          {hasLink && (
                            <CardContent className="p-0 flex-1">
                              <iframe
                                src={toDrivePreviewUrl(ch.driveUrl)}
                                title={`${chapterTitle} - ${chapterSubtitle}`}
                                loading="lazy"
                                className="block w-full h-[230px] border-0 bg-slate-100 dark:bg-slate-950"
                                allow="autoplay"
                              />
                            </CardContent>
                          )}
                        </Card>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>


            {/* Prev / Next Major Navigation */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4">
              {prevMajor ? (
                <Button
                  variant="outline"
                  onClick={() => handleSelectMajor(prevMajor.slug)}
                  className="justify-start h-auto py-3 px-4 rounded-xl border-slate-200 dark:border-slate-800"
                >
                  <ChevronLeft className="w-4 h-4 mr-2 shrink-0" />
                  <div className="text-left">
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      {t.docs.previousMajor}
                    </div>
                    <div className="text-sm font-semibold">
                      {prevMajor.title[language]}
                    </div>
                  </div>
                </Button>
              ) : (
                <div />
              )}

              {nextMajor && (
                <Button
                  variant="outline"
                  onClick={() => handleSelectMajor(nextMajor.slug)}
                  className="justify-end h-auto py-3 px-4 rounded-xl border-slate-200 dark:border-slate-800"
                >
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      {t.docs.nextMajor}
                    </div>
                    <div className="text-sm font-semibold">
                      {nextMajor.title[language]}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-2 shrink-0" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
