import { profile } from '../data/profile.ts'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {year} {profile.name}. Content licensed under{' '}
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
            CC BY-NC-SA 4.0
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
