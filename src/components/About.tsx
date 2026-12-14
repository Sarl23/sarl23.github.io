import { profile, socials } from '../data/profile.ts'
import boyaconf from '../assets/boyaconf.webp'

export function About() {
  return (
    <section id="about-me" className="section">
      <div className="container">
        <h2 className="section__title">About Me</h2>
        <div className="about">
          <div className="about__text">
            <p>
              <strong>{profile.quote}</strong>
            </p>
            <p>
              Great that you'd like to know me. I am 25 years old and a Computing and Systems Engineering student at
              Pedagogical and Technological University of Colombia. I am a person who can make mistakes and thus learn
              from them to achieve personal success. I like to be updated in computer science and technologies. I'm
              currently looking for an opportunity to work and improve my skills, as well as participate in an
              organization and give back to the community or society.
            </p>
            <p>
              Aiming to get and share knowledge, I'm <strong>Co-founder and Co-organizer</strong> of{' '}
              <a href="https://boyaconf.com/" target="_blank" rel="noreferrer">
                @BoyaConf
              </a>
              , an initiative in my region where we have created a software development community and support every
              person or student who has an interest in tech topics.
            </p>
            <div className="about__links">
              <div>
                <p className="label">Email me</p>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <ul className="socials">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                      <Icon aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <img className="about__image" src={boyaconf} alt="BoyaConf community event" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
