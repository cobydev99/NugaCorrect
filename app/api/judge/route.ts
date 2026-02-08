import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { supabase } from '@/lib/supabase'
import { JUDGE_SYSTEM_PROMPT } from '@/lib/prompt'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(request: NextRequest) {
  let input: string

  try {
    const body = await request.json()
    input = body.input
  } catch {
    return NextResponse.json(
      { error: '잘못된 요청 형식입니다.' },
      { status: 400 }
    )
  }

  if (!input || typeof input !== 'string' || input.trim().length === 0) {
    return NextResponse.json(
      { error: '상황을 입력해주세요.' },
      { status: 400 }
    )
  }

  if (input.length > 2000) {
    return NextResponse.json(
      { error: '입력은 2000자 이내로 작성해주세요.' },
      { status: 400 }
    )
  }

  let judgment: string

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      system: JUDGE_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: input.trim() }],
      max_tokens: 1024,
    })

    const textBlock = response.content.find((block) => block.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text response from Claude')
    }
    judgment = textBlock.text
  } catch (err) {
    console.error('Claude API error:', err)
    return NextResponse.json(
      { error: '판정 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    )
  }

  try {
    const { data, error } = await supabase
      .from('results')
      .insert({ input: input.trim(), judgment })
      .select('id')
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ id: data.id, judgment })
  } catch {
    return NextResponse.json(
      { error: '결과 저장 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
