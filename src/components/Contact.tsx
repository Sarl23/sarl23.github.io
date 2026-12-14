import { useState, type FormEvent } from 'react'
import { FaPaperPlane } from 'react-icons/fa'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container container--narrow">
        <h2 className="section__title">Contact</h2>
        <form name="contact" method="POST" className="form" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>
          <label className="form__field">
            <span>Name</span>
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label className="form__field">
            <span>Email</span>
            <input type="email" name="email" placeholder="email@example.com" required />
          </label>
          <label className="form__field">
            <span>Message</span>
            <textarea name="Message" rows={5} placeholder="Your message" required />
          </label>
          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send'} <FaPaperPlane aria-hidden />
          </button>
          <p className="form__status" role="status">
            {status === 'sent' && 'Thanks! Your message has been sent.'}
            {status === 'error' && 'Something went wrong. Please email me directly.'}
          </p>
        </form>
      </div>
    </section>
  )
}
