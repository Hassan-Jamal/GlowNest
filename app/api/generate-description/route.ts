import { NextRequest, NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY

export async function POST(request: NextRequest) {
  try {
    if (!GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { productName, category, type, collection, colors, sizes } = body

    if (!productName) {
      return NextResponse.json(
        { error: 'Product name is required' },
        { status: 400 }
      )
    }

    const prompt = `Generate a compelling, professional product description for an e-commerce fashion store. 

Product Details:
- Name: ${productName}
- Category: ${category || 'Fashion'}
- Type: ${type || 'Clothing'}
- Collection: ${collection || 'Latest Collection'}
- Available Colors: ${colors?.join(', ') || 'Multiple colors'}
- Available Sizes: ${sizes?.join(', ') || 'Various sizes'}

Requirements:
- Write 2-3 sentences that are engaging and persuasive
- Highlight quality, style, and versatility
- Use professional fashion terminology
- Make it suitable for Pakistani/South Asian market
- Do not include prices or promotional offers
- Keep it under 150 words

Return ONLY the description text, no quotes or additional formatting.`

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a professional fashion copywriter specializing in e-commerce product descriptions for a Pakistani clothing store. Write compelling, elegant descriptions that appeal to fashion-conscious customers.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 150,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Groq API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to generate description' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const description = data.choices?.[0]?.message?.content?.trim()

    if (!description) {
      return NextResponse.json(
        { error: 'No description generated' },
        { status: 500 }
      )
    }

    return NextResponse.json({ description })
  } catch (error) {
    console.error('Error generating description:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

