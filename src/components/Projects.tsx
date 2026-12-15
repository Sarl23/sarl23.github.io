import { FaExternalLinkAlt, FaGithub, FaStar } from 'react-icons/fa'
import { github } from '../data/profile.ts'
import { useGithubRepos } from '../hooks/useGithubRepos.ts'

const profileUrl = `https://github.com/${github.user}`

export function Projects() {
  const state = useGithubRepos(github.user, github.projectsLimit, github.excludedRepos)

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        {state.status === 'loading' && <p className="muted center">Loading projects…</p>}
        {state.status === 'error' && (
          <p className="muted center">
            Projects could not be loaded. See them on{' '}
            <a href={profileUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        )}
        {state.status === 'success' && (
          <ul className="grid grid--3">
            {state.repos.map((repo) => (
              <li key={repo.id} className="card project">
                <h3>{repo.name.replace(/[-_]/g, ' ')}</h3>
                <p className="muted">{repo.description ?? 'No description yet.'}</p>
                <div className="project__meta">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.stargazers_count > 0 && (
                    <span>
                      <FaStar aria-hidden /> {repo.stargazers_count}
                    </span>
                  )}
                </div>
                <div className="project__links">
                  <a href={repo.html_url} target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden /> Code
                  </a>
                  {repo.homepage && (
                    <a href={repo.homepage} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt aria-hidden /> Demo
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="center">
          <a className="button button--outline" href={profileUrl} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden /> View all on GitHub
          </a>
        </p>
      </div>
    </section>
  )
}
