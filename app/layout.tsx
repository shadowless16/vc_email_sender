import './globals.css'

export const metadata = {
  title: 'VC Email Sender',
  description: 'Send pitch emails to VCs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}