// components/LanguageSwitcher.tsx
'use client'

import { useState, useEffect } from 'react'

const LANGUAGES = [
  { code: 'id', label: '🇮🇩 Indonesia' },
  { code: 'en', label: '🇺🇸 English' },
  { code: 'fr', label: '🇫🇷 Français' },
  { code: 'ja', label: '🇯🇵 日本語' },
]

export default function LanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState('id')

  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )NEXT_LOCALE=([^;]*)/)
    if (match) setCurrentLang(match[1])
  }, [])

  const changeLanguage = (locale: string) => {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; sameSite=lax`
    
    const baseDomain = window.location.hostname.includes('riznetofficial.com') 
      ? 'riznetofficial.com' 
      : 'localhost'
      
    const newHost = locale === 'id' ? baseDomain : `${locale}.${baseDomain}`
    
    if (window.location.hostname !== newHost) {
      window.location.hostname = newHost
    } else {
      window.location.reload()
    }
  }

  return (
    <select 
      value={currentLang} 
      onChange={(e) => changeLanguage(e.target.value)}
      className="border rounded px-2 py-1 bg-background text-foreground text-sm"
    >
      {LANGUAGES.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.label}
        </option>
      ))}
    </select>
  )
}