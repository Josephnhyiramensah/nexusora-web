import { useState } from 'react'
import { Icon } from './Icons.jsx'

// mailto: links open in a new tab, so a browser that hands email to Gmail or
// Outlook on the web never replaces the page the visitor is on.
export function MailTo({ address, subject, className, children }) {
  const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children || address}</a>
}

// Address with "Write an email" and "Copy address" actions.
export default function EmailActions({ address, subject }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
    } catch {
      const t = document.createElement('textarea')
      t.value = address; document.body.appendChild(t); t.select()
      try { document.execCommand('copy') } finally { t.remove() }
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="emailact">
      <div className="emailact__addr">{address}</div>
      <div className="emailact__btns">
        <MailTo address={address} subject={subject} className="btn btn--sm btn--navy"><Icon name="mail" size={15} /> Write an email</MailTo>
        <button type="button" className="btn btn--sm btn--ghost" onClick={copy} aria-live="polite">
          <Icon name={copied ? 'check' : 'doc'} size={15} /> {copied ? 'Copied' : 'Copy address'}
        </button>
      </div>
    </div>
  )
}
