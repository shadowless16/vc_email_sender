'use client'
import { useState } from 'react'

export default function Home() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    details: ''
  })
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setMessage('')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      setMessage(response.ok ? 'Email sent successfully!' : result.error)
      if (response.ok) setFormData({ email: '', name: '', details: '' })
    } catch (error) {
      setMessage('Failed to send email')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="container">
      <h1>VC Pitch Sender</h1>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="email"
          placeholder="VC Email Address"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="VC Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <textarea
          placeholder="Additional Details (optional)"
          value={formData.details}
          onChange={(e) => setFormData({...formData, details: e.target.value})}
        />
        <button type="submit" disabled={sending}>
          {sending ? (
            <>
              <span className="spinner"></span>
              Sending...
            </>
          ) : (
            'Send Pitch Email'
          )}
        </button>
      </form>
      {message && (
        <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  )
}