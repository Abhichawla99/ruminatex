'use client'

import { useState } from 'react'
import { FOUNDER, SITE } from '@/lib/seo/facts'

const display = { fontFamily: 'var(--font-bebas-neue), sans-serif' }
const inputClass =
  'w-full bg-[#111111] border border-[#262626] text-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-[#5c5c5c] focus:border-[#ebff00]'
const labelClass = 'block font-mono-rx text-[11px] uppercase tracking-[0.08em] text-[#a3a3a3] mb-2'

/**
 * The short brief. It writes the email for the visitor and opens it in their own email app,
 * addressed to the studio. Nothing is sent from the site, so the confirmation says so, and
 * offers the same text to copy when no email app opens.
 */
export default function BriefForm() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [film, setFilm] = useState('')
  const [when, setWhen] = useState('')
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)

  const firstName = FOUNDER.name.split(' ')[0]
  const subject = `Film brief from ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`
  const body = [
    `Hi ${firstName},`,
    '',
    film.trim(),
    ...(when.trim() ? ['', `Needed by: ${when.trim()}`] : []),
    '',
    name.trim(),
    ...(company.trim() ? [company.trim()] : []),
  ].join('\n')
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const openEmail = () => {
    window.location.href = mailto
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${SITE.email}\nSubject: ${subject}\n\n${body}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (ready) {
    return (
      <div>
        <p className="text-white leading-none mb-4" style={{ ...display, fontSize: 'clamp(34px, 5vw, 48px)' }}>
          Your email is written.
        </p>
        <p className="text-[#a3a3a3] leading-relaxed mb-6">
          Your email app should have opened with the brief in it. Press send there and it goes to {FOUNDER.name}, the
          founder.
        </p>
        <pre className="font-mono-rx text-[12px] leading-relaxed text-[#cfcfcb] bg-[#111111] border border-[#262626] p-4 mb-6 whitespace-pre-wrap max-h-48 overflow-auto">
          {body}
        </pre>
        <div className="flex flex-wrap gap-3 mb-5">
          <button type="button" onClick={openEmail} className="rx-btn rx-btn-y">
            Open the email again
          </button>
          <button type="button" onClick={copy} className="rx-btn">
            {copied ? 'Copied' : 'Copy the brief'}
          </button>
          <button type="button" onClick={() => setReady(false)} className="rx-btn">
            Edit
          </button>
        </div>
        <p className="text-sm text-[#8a8a86]">
          If no email app opened, copy the brief and send it to{' '}
          <a href={`mailto:${SITE.email}`} className="text-white hover:text-[#ebff00]">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setCopied(false)
        setReady(true)
        openEmail()
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="brief-name" className={labelClass}>Your name</label>
          <input id="brief-name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="brief-company" className={labelClass}>Company or brand</label>
          <input id="brief-company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="brief-film" className={labelClass}>What is the film for?</label>
        <textarea
          id="brief-film"
          required
          rows={4}
          value={film}
          onChange={(e) => setFilm(e.target.value)}
          className={`${inputClass} resize-none`}
          placeholder="The product or the story, who has to see it and where it will run."
        />
      </div>
      <div>
        <label htmlFor="brief-when" className={labelClass}>When do you need it?</label>
        <input id="brief-when" type="text" value={when} onChange={(e) => setWhen(e.target.value)} className={inputClass} placeholder="A date or a rough month" />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button type="submit" className="rx-btn rx-btn-y rx-btn-lg">
          Write my email
        </button>
        <p className="text-sm text-[#8a8a86] max-w-xs">
          Opens your email app with the brief written. Nothing is sent until you press send.
        </p>
      </div>
    </form>
  )
}
