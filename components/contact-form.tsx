"use client"
import { useState } from "react"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setStatus(res.ok ? "sent" : "error")
  }

  const inputClass =
    "w-full bg-transparent border-b border-[var(--hairline)] py-3 text-base placeholder:opacity-30 focus:outline-none focus:border-[var(--ink)] transition-colors"

  if (status === "sent") {
    return (
      <div className="py-16 text-center">
        <p className="font-mono text-xs tracking-widest uppercase opacity-60 mb-4">MSG · SENT</p>
        <p className="text-2xl font-bold">Message received.</p>
        <p className="opacity-60 mt-2">I&apos;ll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-xl" noValidate>
      <div>
        <label htmlFor="name" className="font-mono text-xs tracking-widest uppercase opacity-50 block mb-2">Name</label>
        <input
          id="name"
          type="text"
          required
          value={form.name}
          onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
          className={inputClass}
          placeholder="Your name"
          aria-required
        />
      </div>
      <div>
        <label htmlFor="email" className="font-mono text-xs tracking-widest uppercase opacity-50 block mb-2">Email</label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
          className={inputClass}
          placeholder="your@email.com"
          aria-required
        />
      </div>
      <div>
        <label htmlFor="message" className="font-mono text-xs tracking-widest uppercase opacity-50 block mb-2">Message</label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          className={`${inputClass} resize-none`}
          placeholder="What's on your mind?"
          aria-required
        />
      </div>
      {status === "error" && (
        <p className="font-mono text-xs text-red-500">Something went wrong. Please try again.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="font-mono text-xs tracking-widest uppercase border border-[var(--ink)] px-8 py-3 hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)]"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  )
}
