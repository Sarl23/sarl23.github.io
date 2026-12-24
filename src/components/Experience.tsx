import { experience } from '../data/profile.ts'

export function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container container--narrow">
        <h2 className="section__title">Experience</h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="timeline__item">
              <p className="timeline__period">{item.period}</p>
              <h3>
                {item.role} ·{' '}
                {item.companyUrl ? (
                  <a href={item.companyUrl} target="_blank" rel="noreferrer">
                    {item.company}
                  </a>
                ) : (
                  item.company
                )}
              </h3>
              <p>{item.description}</p>
              {item.technologies && (
                <ul className="tags">
                  {item.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
