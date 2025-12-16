# VC Email Sender

A serverless email sender for pitching to VCs, built with Next.js and SendGrid.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure SendGrid:
   - Get your SendGrid API key from https://sendgrid.com
   - Verify your sender email in SendGrid
   - Update `.env.local` with your credentials

3. Run locally:
```bash
npm run dev
```

## Deploy to Vercel

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard:
   - `SENDGRID_API_KEY`
   - `FROM_EMAIL`

## Usage

1. Enter VC's email and name
2. Add optional details
3. Click "Send Email" to send the pitch

The email template includes your complete pitch message with personalized VC name insertion.