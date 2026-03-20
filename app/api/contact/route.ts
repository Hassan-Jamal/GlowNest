import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

// Email transporter configuration
const createTransporter = () => {
  // If email credentials are provided, use SMTP
  if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || "587"),
      secure: process.env.EMAIL_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }

  // Default: Use Gmail with App Password
  // For Gmail, you need to:
  // 1. Enable 2-factor authentication
  // 2. Generate an App Password: https://myaccount.google.com/apppasswords
  // 3. Use the App Password in EMAIL_PASS
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }

  return null
}

// Send email function
async function sendEmail(data: {
  name: string
  email: string
  phone: string
  message: string
}) {
  const transporter = createTransporter()

  if (!transporter) {
    console.warn("Email transporter not configured. Set EMAIL_USER and EMAIL_PASS environment variables.")
    return false
  }

  const recipientEmail = process.env.CONTACT_EMAIL || "glownest.beautyproducts@gmail.com"

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || "glownest.beautyproducts@gmail.com",
      to: recipientEmail,
      replyTo: data.email,
      subject: `New Contact Form Submission from ${data.name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f9f9f9;
              }
              .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 8px 8px 0 0;
                text-align: center;
              }
              .content {
                background: white;
                padding: 30px;
                border-radius: 0 0 8px 8px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
              }
              .field {
                margin-bottom: 20px;
                padding-bottom: 15px;
                border-bottom: 1px solid #eee;
              }
              .field-label {
                font-weight: bold;
                color: #667eea;
                margin-bottom: 5px;
                text-transform: uppercase;
                font-size: 12px;
              }
              .field-value {
                color: #333;
                font-size: 14px;
              }
              .message-box {
                background: #f5f5f5;
                padding: 15px;
                border-radius: 5px;
                border-left: 4px solid #667eea;
                margin-top: 10px;
              }
              .footer {
                text-align: center;
                margin-top: 20px;
                padding-top: 20px;
                border-top: 1px solid #eee;
                color: #666;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>New Contact Form Submission</h2>
              </div>
              <div class="content">
                <div class="field">
                  <div class="field-label">Name</div>
                  <div class="field-value">${data.name}</div>
                </div>
                
                <div class="field">
                  <div class="field-label">Email</div>
                  <div class="field-value">
                    <a href="mailto:${data.email}">${data.email}</a>
                  </div>
                </div>
                
                <div class="field">
                  <div class="field-label">Phone</div>
                  <div class="field-value">
                    <a href="tel:${data.phone}">${data.phone}</a>
                  </div>
                </div>
                
                <div class="field">
                  <div class="field-label">Message</div>
                  <div class="message-box">${data.message.replace(/\n/g, "<br>")}</div>
                </div>
                
                <div class="footer">
                  <p>This email was sent from the GlowNest contact form.</p>
                  <p>Reply to: <a href="mailto:${data.email}">${data.email}</a></p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

Message:
${data.message}

---
This email was sent from the GlowNest contact form.
Reply to: ${data.email}
      `.trim(),
    }

    await transporter.sendMail(mailOptions)
    console.log("Contact form email sent successfully to", recipientEmail)
    return true
  } catch (error) {
    console.error("Error sending email:", error)
    return false
  }
}

export async function GET(request: NextRequest) {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 503 })
  }
  try {
    const { data: messages, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw error
    }

    return NextResponse.json(
      {
        success: true,
        data: messages,
        count: messages?.length || 0,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error fetching messages:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch messages",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 503 })
  }
  try {
    const body = await request.json()

    // Save to database
    const { data: message, error } = await supabase
      .from('contacts')
      .insert([body])
      .select()
      .single()

    if (error) {
      throw error
    }

    // Send email notification
    try {
      await sendEmail({
        name: body.name || "",
        email: body.email || "",
        phone: body.phone || "",
        message: body.message || "",
      })
    } catch (emailError) {
      // Log email error but don't fail the request
      // The message is already saved to the database
      console.error("[v0] Error sending email notification:", emailError)
    }

    return NextResponse.json(
      {
        success: true,
        data: message,
        emailSent: true,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Error creating message:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create message",
      },
      { status: 500 },
    )
  }
}
