import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }

  // Log submission
  console.log("[contact]", { name, email, message, ts: new Date().toISOString() })

  // TODO: connect email provider (Resend)
  // import { Resend } from "resend"
  // const resend = new Resend(process.env.RESEND_API_KEY)
  // await resend.emails.send({ from: "...", to: "...", subject: ..., text: message })

  return NextResponse.json({ ok: true })
}
