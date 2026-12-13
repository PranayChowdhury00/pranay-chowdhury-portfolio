import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import Button from './Button.jsx'
import { useToast } from './Toast.jsx'
import { ASSETS, PROFILE } from '../data/profile.js'

// Downloads the real PDF. If the file is missing (or the host answers with an HTML fallback page),
// a clear message is shown instead of downloading something broken.
export default function CVButton({ variant = 'primary', children = 'Download My CV', className = '' }) {
  const [busy, setBusy] = useState(false)
  const { notify } = useToast()

  async function handleClick(e) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      const res = await fetch(ASSETS.cvPath, { method: 'HEAD', cache: 'no-store' })
      const type = res.headers.get('content-type') || ''
      if (!res.ok || !type.toLowerCase().includes('pdf')) throw new Error('CV file not available')

      const link = document.createElement('a')
      link.href = ASSETS.cvPath
      link.download = ASSETS.cvFileName
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      notify(`The CV is not available right now. Please email ${PROFILE.email} and I will send it over.`, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button variant={variant} href={ASSETS.cvPath} download={ASSETS.cvFileName} onClick={handleClick} className={className}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
      {children}
    </Button>
  )
}
