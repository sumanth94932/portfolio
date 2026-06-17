import { NextRequest, NextResponse } from 'next/server'

const sendgridApiKey = process.env.SENDGRID_API_KEY
const recipientEmail = process.env.CONTACT_EMAIL || 'sumanthreddyr126@gmail.com'
const senderEmail = process.env.SENDGRID_FROM_EMAIL || recipientEmail

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body || {}

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    if (!sendgridApiKey) {
      return NextResponse.json(
        {
          error:
            'Email service is not configured. Please set SENDGRID_API_KEY and CONTACT_EMAIL in your environment.',
        },
        { status: 500 }
      )
    }

    const textBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    const htmlBody = `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`

    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${sendgridApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: recipientEmail }],
          },
        ],
        from: { email: senderEmail, name: 'Portfolio Contact Form' },
        reply_to: { email, name },
        subject: `Portfolio Contact from ${name}`,
        content: [
          { type: 'text/plain', value: textBody },
          { type: 'text/html', value: htmlBody },
        ],
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('SendGrid error:', response.status, errorText)
      return NextResponse.json(
        { error: 'Unable to send message at this time.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact email error:', error)
    return NextResponse.json(
      { error: 'Unable to send message at this time.' },
      { status: 500 }
    )
  }
}
