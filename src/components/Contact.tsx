import { FaEnvelope } from 'react-icons/fa'
import { profile, socials } from '../data/profile.ts'

export function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container container--narrow center">
        <h2 className="section__title">Contact</h2>
        <p className="muted">Have a project or an opportunity in mind? Send me an email or find me on social media.</p>
        <p>
          <a className="button" href={`mailto:${profile.email}`}>
            <FaEnvelope aria-hidden /> Send me an email
          </a>
        </p>
        <ul className="socials socials--center">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                <Icon aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
