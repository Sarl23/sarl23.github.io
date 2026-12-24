import { FaEnvelope } from 'react-icons/fa'
import { profile } from '../data/profile.ts'

export function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container container--narrow center">
        <h2 className="section__title">Contact</h2>
        <p className="muted">Have a project or an opportunity in mind? Send me an email.</p>
        <p>
          <a className="button" href={`mailto:${profile.email}`}>
            <FaEnvelope aria-hidden /> Send me an email
          </a>
        </p>
      </div>
    </section>
  )
}
