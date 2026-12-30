import { NextResponse } from 'next/server'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(120, 'Name is too long.'),
  email: z.string().trim().email('Please provide a valid email address.').max(200),
  phone: z.string().trim().max(40).optional().default(''),
  subject: z.string().trim().min(1, 'Subject is required.').max(200, 'Subject is too long.'),
  message: z.string().trim().min(1, 'Message is required.').max(4000, 'Message is too long.'),
  website: z.string().optional(), // Honeypot field for bots
})

const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 5
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitStore.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true
  }

  entry.count += 1
  return false
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'All fields (Name, Email, Subject, Message) are required and must be valid.' },
        { status: 400 }
      )
    }

    // Silently succeed if honeypot is triggered
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ success: true, message: 'Message sent successfully.' })
    }

    const { name, email, phone, subject, message } = parsed.data
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!token || !chatId) {
      console.error('Telegram bot credentials are not configured.')
      return NextResponse.json(
        { error: 'Server error: Telegram credentials are not properly configured.' },
        { status: 500 }
      )
    }

    const origin = request.headers.get('referer') || request.headers.get('origin') || 'Unknown Origin'

    let text = `<b>📬 New Portfolio Message</b>\n\n` +
      `<b>🌐 Source URL:</b> ${escapeHtml(origin)}\n` +
      `<b>👤 Name:</b> ${escapeHtml(name)}\n` +
      `<b>📧 Email:</b> ${escapeHtml(email)}\n`

    if (phone) {
      text += `<b>📞 Phone:</b> ${escapeHtml(phone)}\n`
    }

    text += `<b>📝 Subject:</b> ${escapeHtml(subject)}\n\n` +
      `<b>💬 Message:</b>\n${escapeHtml(message)}`

    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    })

    const responseData = await response.json()

    if (!response.ok || !responseData.ok) {
      console.error('Telegram API Response Error:', responseData)
      return NextResponse.json(
        { error: responseData.description || 'Failed to deliver the message to Telegram.' },
        { status: response.status || 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' })
  } catch (error: unknown) {
    console.error('Contact Form Handling Error:', error)
    const message = error instanceof Error ? error.message : 'An internal server error occurred.'
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

// Helper to escape HTML characters in user input to prevent issues with Telegram parse_mode: HTML
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
