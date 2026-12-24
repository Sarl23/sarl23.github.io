# sergio-rojas.dev

Personal portfolio of Sergio Rojas, deployed on Netlify at https://sergio-rojas.dev.

## Stack

- [React](https://react.dev) + [Vite](https://vite.dev) + TypeScript
- [react-icons](https://react-icons.github.io/react-icons/)
- GitHub REST API for the projects section (public repos, fetched in the browser)

## Development

Requires Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Code style

- **ESLint** (`eslint.config.js`): TypeScript, React Hooks and React Refresh rules.
- **Prettier** (`.prettierrc.json`): formatting. ESLint does not check formatting (`eslint-config-prettier`).
- **EditorConfig** (`.editorconfig`): basic editor settings.
- A **pre-commit hook** (husky + lint-staged) runs ESLint and Prettier on staged files. It is installed by `npm install`.

```bash
npm run lint          # check lint rules
npm run lint:fix      # fix what ESLint can
npm run format        # format all files
npm run format:check  # check formatting without writing
```

## Structure

- `src/data/profile.ts` — all site content (texts, links, experience, services, skills) and the GitHub settings for the projects section
- `src/components/` — one component per section
- `src/index.css` — styles; theme tokens (colors, fonts, spacing) live in `:root`

## Deploy

Netlify builds with `npm run build` and publishes `dist/` (see `netlify.toml`).
