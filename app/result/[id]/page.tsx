import { Metadata } from 'next'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import ResultActions from '@/components/ResultActions'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const { data } = await supabase.from('results').select('judgment').eq('id', id).single()

  const oneLiner = data?.judgment?.match(/\[한줄 판정\]\s*(.*)/)?.[1] || 'AI 판정 결과'

  return {
    title: `누가맞아 - ${oneLiner}`,
    description: oneLiner,
    openGraph: {
      title: `누가맞아 - ${oneLiner}`,
      description: oneLiner,
      type: 'article',
    },
  }
}

function parseJudgment(text: string) {
  const sections = {
    verdict: '',
    reason: '',
    however: '',
    suggestion: '',
  }

  const verdictMatch = text.match(/\[한줄 판정\]\s*([\s\S]*?)(?=\[왜냐면\]|$)/)
  const reasonMatch = text.match(/\[왜냐면\]\s*([\s\S]*?)(?=\[근데 말이야\]|$)/)
  const howeverMatch = text.match(/\[근데 말이야\]\s*([\s\S]*?)(?=\[이렇게 해봐\]|$)/)
  const suggestionMatch = text.match(/\[이렇게 해봐\]\s*([\s\S]*?)$/)

  if (verdictMatch) sections.verdict = verdictMatch[1].trim()
  if (reasonMatch) sections.reason = reasonMatch[1].trim()
  if (howeverMatch) sections.however = howeverMatch[1].trim()
  if (suggestionMatch) sections.suggestion = suggestionMatch[1].trim()

  return sections
}

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data, error } = await supabase.from('results').select('*').eq('id', id).single()

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 via-red-50 to-orange-50 font-[family-name:var(--font-geist-sans)]">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
          <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-red-200/20 blur-3xl" />
        </div>
        <main className="relative mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-12">
          <div className="rounded-2xl border border-orange-100 bg-white/70 p-8 text-center shadow-sm backdrop-blur-sm">
            <p className="text-5xl font-bold text-gray-300">?</p>
            <h1 className="mt-4 text-xl font-bold text-gray-700">판정 결과를 찾을 수 없어요</h1>
            <p className="mt-2 text-sm text-gray-400">링크가 잘못되었거나, 삭제된 결과일 수 있어요.</p>
            <Link
              href="/judge"
              className="mt-6 inline-block rounded-2xl bg-orange-500 px-8 py-3 text-base font-bold text-white shadow-lg shadow-orange-300/40 transition-all duration-300 hover:bg-orange-600 hover:scale-[1.02] active:scale-[0.98]"
            >
              새로 판정받기
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const sections = parseJudgment(data.judgment || '')

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-red-50 to-orange-50 font-[family-name:var(--font-geist-sans)]">
      {/* Decorative background circles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-red-200/20 blur-3xl" />
        <div className="absolute -bottom-16 right-1/4 h-56 w-56 rounded-full bg-amber-200/25 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-md flex-col items-center px-6 py-12">
        {/* Header */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-gray-800"
        >
          누가맞아
        </Link>
        <p className="mt-1 text-sm text-gray-400">AI 판정 결과</p>

        {/* Judgment Card */}
        <div className="mt-8 w-full rounded-2xl border border-orange-100 bg-white/70 shadow-sm backdrop-blur-sm">
          {/* Verdict */}
          {sections.verdict && (
            <div className="animate-[fadeInUp_0.6s_ease-out] border-b border-orange-100 px-6 py-6">
              <p className="text-xs font-semibold tracking-wide text-orange-400 uppercase">한줄 판정</p>
              <p className="mt-2 text-xl font-bold leading-relaxed text-gray-800">
                {sections.verdict}
              </p>
            </div>
          )}

          {/* Reason */}
          {sections.reason && (
            <div className="animate-[fadeInUp_0.6s_ease-out_0.15s_both] border-b border-orange-100 px-6 py-5">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">왜냐면</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 whitespace-pre-line">
                {sections.reason}
              </p>
            </div>
          )}

          {/* However */}
          {sections.however && (
            <div className="animate-[fadeInUp_0.6s_ease-out_0.3s_both] border-b border-orange-100 px-6 py-5">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">근데 말이야</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 whitespace-pre-line">
                {sections.however}
              </p>
            </div>
          )}

          {/* Suggestion */}
          {sections.suggestion && (
            <div className="animate-[fadeInUp_0.6s_ease-out_0.45s_both] px-6 py-5">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">이렇게 해봐</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 whitespace-pre-line">
                {sections.suggestion}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <ResultActions />

        {/* Footer */}
        <footer className="mt-auto pt-12 pb-6 text-center text-xs text-gray-300">
          재미로만 봐주세요 &middot; 진짜 싸움은 대화로!
        </footer>
      </main>
    </div>
  )
}
