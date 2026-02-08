"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const MAX_CHARS = 2000

export default function JudgePage() {
  const router = useRouter()
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return

    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: input.trim() }),
      })

      if (!res.ok) {
        throw new Error('판정 요청에 실패했어요. 다시 시도해주세요.')
      }

      const data = await res.json()
      router.push(`/result/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했어요.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-red-50 to-orange-50 font-[family-name:var(--font-geist-sans)]">
      {/* Decorative background circles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-red-200/20 blur-3xl" />
        <div className="absolute -bottom-16 right-1/4 h-56 w-56 rounded-full bg-amber-200/25 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-md flex-col px-6 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="mb-8 inline-flex w-fit items-center gap-1 text-sm font-medium text-gray-400 transition-colors hover:text-orange-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          돌아가기
        </Link>

        {/* Header */}
        <h1 className="animate-[fadeInDown_0.6s_ease-out] text-3xl font-extrabold tracking-tight text-gray-800">
          무슨 일이야?{' '}
          <span className="text-orange-500">
            다 말해봐
          </span>
        </h1>

        {/* Textarea */}
        <div className="animate-[fadeInUp_0.6s_ease-out_0.15s_both] mt-8 flex flex-1 flex-col">
          <div className="relative flex-1">
            <textarea
              value={input}
              onChange={(e) => {
                if (e.target.value.length <= MAX_CHARS) {
                  setInput(e.target.value)
                  setError('')
                }
              }}
              placeholder="어떤 상황인지, 내 입장은 뭔지 자유롭게 적어봐"
              className="min-h-[200px] w-full flex-1 resize-none rounded-2xl border border-orange-100 bg-white/70 p-5 text-base leading-relaxed text-gray-700 shadow-sm backdrop-blur-sm transition-all duration-200 placeholder:text-gray-300 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-200/50"
              disabled={isLoading}
              style={{ minHeight: '200px' }}
            />

            {/* Character count */}
            <div className="mt-2 flex justify-end">
              <span className={`text-xs font-medium ${input.length > MAX_CHARS * 0.9 ? 'text-red-400' : 'text-gray-300'}`}>
                {input.length}/{MAX_CHARS}
              </span>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-500">
              {error}
            </div>
          )}

          {/* Submit button */}
          <div className="animate-[fadeInUp_0.6s_ease-out_0.3s_both] mt-6 pb-6">
            <button
              onClick={handleSubmit}
              disabled={!input.trim() || isLoading}
              className="block w-full rounded-2xl bg-orange-500 px-8 py-4 text-center text-lg font-bold text-white shadow-lg shadow-orange-300/40 transition-all duration-300 hover:bg-orange-600 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-lg disabled:hover:bg-orange-500"
            >
              {isLoading ? '판정 중...' : '판정받기'}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
