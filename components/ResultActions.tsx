'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ResultActions() {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const url = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url,
        })
        return
      } catch {
        // User cancelled or share failed, fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API not available
    }
  }

  return (
    <div className="mt-8 flex w-full flex-col gap-3">
      <button
        onClick={handleShare}
        className="w-full rounded-2xl bg-orange-500 px-8 py-4 text-center text-lg font-bold text-white shadow-lg shadow-orange-300/40 transition-all duration-300 hover:bg-orange-600 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
      >
        {copied ? '복사됨!' : '공유하기'}
      </button>
      <Link
        href="/judge"
        className="block w-full rounded-2xl border-2 border-orange-300 bg-white/70 px-8 py-4 text-center text-lg font-bold text-orange-500 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-orange-50 active:scale-[0.98]"
      >
        나도 해보기
      </Link>
    </div>
  )
}
