import sgMail from '@sendgrid/mail'
import { NextRequest, NextResponse } from 'next/server'

sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

export async function POST(request: NextRequest) {
  try {
    const { email, name, details } = await request.json()

    const emailTemplate = `Subject: Pitch: Live MVP Ready - Pan-African Educeptis African Limited for Solving Africa's Graduate Skills Gap and Educational broken system

Dear ${name},

I hope you're doing well. I'm Wisdom Isaac Oku, Founder & CEO of Educeptis Africa Limited, Africa's Premiere Academic and professional ecosystem.

We've just launched our live MVP, built by a lean team of 8 engineers and product leads. Targeting Africa's 20B+ tertiary education and career readiness market, our solution mirrors scalable models like Andela, LinkedIn and Coursera- localized for Africa. Early pilot shows traction with 120+ beta users from Universities in Lagos and Nairobi engaging with our campus share and marketplace and educators with our mentorship tools.

We're raising $15k pre-seed to run user tests, iterate, and hit our first 16,000 users in Q1.

${details ? `Additional context: ${details}\n\n` : ''}I'd value your feedback on our approach and would be grateful to share our deck. Are you open to a quick 15-minute chat sometime next week?

Best,  
Wisdom Isaac Oku 
Founder & CEO | Educeptis African Limited 
2349125442676 | https://educeptis.africa | 
educeptis.africa
Lagos Nigeria`

    const msg = {
      to: email,
      from: process.env.FROM_EMAIL!,
      subject: "Pitch: Live MVP Ready - Pan-African Educeptis African Limited for Solving Africa's Graduate Skills Gap and Educational broken system",
      text: emailTemplate,
    }

    await sgMail.send(msg)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('SendGrid error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}