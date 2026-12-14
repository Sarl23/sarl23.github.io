import { profile } from '../data/profile.ts'

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <p className="hero__greeting">{profile.greeting}</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__roles">{profile.roles.join(' | ')}</p>
      </div>
    </section>
  )
}
