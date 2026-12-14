import { services } from '../data/profile.ts'

export function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <h2 className="section__title">Services</h2>
        <ul className="grid grid--4">
          {services.map(({ title, icon: Icon }) => (
            <li key={title} className="card card--center">
              <Icon className="card__icon" aria-hidden />
              <h3>{title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
