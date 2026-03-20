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
    const { productName, description, category, type, collection, colors, sizes, price } = body

    if (!productName) {
      return NextResponse.json(
        { error: 'Product name is required' },
        { status: 400 }
      )
    }

    const prompt = `Generate SEO-optimized metadata for a fashion e-commerce product page. This is for a Pakistani clothing store.

Product Details:
- Name: ${productName}
- Description: ${description || 'Not provided'}
- Category: ${category || 'Fashion'}
- Type: ${type || 'Clothing'}
- Collection: ${collection || 'Latest Collection'}
- Available Colors: ${colors?.join(', ') || 'Multiple colors'}
- Available Sizes: ${sizes?.join(', ') || 'Various sizes'}
- Price: ${price ? `Rs. ${price}` : 'Not specified'}

Generate the following SEO elements in JSON format:
1. meta_title: A compelling title (50-60 characters) that includes the product name and key selling point. Include "Buy Online" or "Shop" for better CTR.
2. meta_description: A persuasive description (150-160 characters) that includes product benefits, call-to-action, and Pakistani market appeal. Include price if provided.
3. meta_keywords: 8-12 relevant keywords separated by commas. Include product name, category, type, and related Pakistani fashion terms like "Pakistani fashion", "desi clothing", "online shopping Pakistan".
4. og_title: Open Graph title for social sharing (similar to meta_title but can be slightly longer)
5. og_description: Open Graph description for social sharing (can be more engaging, up to 200 characters)

Return ONLY valid JSON in this exact format:
{
  "meta_title": "...",
  "meta_description": "...",
  "meta_keywords": "...",
  "og_title": "...",
  "og_description": "..."
}`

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
            content: 'You are an SEO expert specializing in e-commerce product pages for Pakistani fashion stores. Generate SEO metadata that will rank well in Google and attract Pakistani customers. Always return valid JSON only, no markdown or extra text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Groq API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to generate SEO' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content?.trim()

    if (!content) {
      return NextResponse.json(
        { error: 'No SEO content generated' },
        { status: 500 }
      )
    }

    // Parse the JSON response
    try {
      // Clean up the response - remove markdown code blocks if present
      let cleanContent = content
      if (content.startsWith('```')) {
        cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '')
      }
      
      const seoData = JSON.parse(cleanContent)
      return NextResponse.json({ 
        success: true,
        seo: seoData 
      })
    } catch (parseError) {
      console.error('Failed to parse SEO JSON:', content)
      return NextResponse.json(
        { error: 'Failed to parse SEO response' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Error generating SEO:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

