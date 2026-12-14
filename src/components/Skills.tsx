import { skills } from '../data/profile.ts'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section__title">Skills</h2>
        <ul className="grid grid--auto">
          {skills.map((skill) => (
            <li key={skill} className="card card--center">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
