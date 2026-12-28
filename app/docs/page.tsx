import type { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { DocsSection } from "@/components/sections/DocsSection"

export const metadata: Metadata = {
  title: "Docs | MOL RYNA",
  description:
    "Developer documentation by major: Fundamental Web Dev, Modern Frontend Web, Backend Web Dev, Database & DevOps, and Mobile Development.",
}

export default function DocsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DocsSection />
    </main>
  )
}
