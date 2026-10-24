import { useState } from 'react'
import { copyText } from '../lib/format.js'
import { IconCopy } from './Icons.jsx'

export function CopyButton({ text, label = 'Copy Result' }) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    await copyText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button type="button" className="copy-button" onClick={onCopy}>
      <IconCopy />
      {copied ? 'Copied' : label}
    </button>
  )
}
