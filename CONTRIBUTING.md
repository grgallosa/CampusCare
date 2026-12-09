# Contributing to CampusCare

Thanks for your interest in improving CampusCare. This guide keeps changes consistent and easy to review.

## Getting started

```bash
git clone https://github.com/grgallosa/CampusCare.git
cd CampusCare
npm install
npm run dev
```

Before opening a pull request, make sure these pass locally:

```bash
npm run lint
npm run format:check
npm test
npm run build
```

## Workflow

1. Fork the repository (or create a branch if you have write access).
2. Create a branch from `main` using a descriptive name:
   - `feat/ticket-bulk-actions`
   - `fix/sla-countdown-drift`
   - `docs/readme-screenshots`
3. Make focused commits.
4. Open a pull request against `main` and fill in the template.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(optional scope): <short summary>

Optional body explaining what changed and why.
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.

Examples:

- `feat(agent): add bulk claim for Tier 1 queue`
- `fix(sla): keep countdown in sync after re-rating`
- `docs(readme): add screenshots`

## Code style

- The codebase is formatted by Prettier: run `npm run format` before committing.
- ESLint runs in CI; fix warnings where practical.
- Keep components small and colocate tests next to the code they cover.
- Prefer the existing design tokens in `src/index.css` over hardcoded colours.

## Tests

- Add or update tests for logic changes.
- Test files live beside the source as `*.test.js` / `*.test.jsx`.
- Run `npm test` (or `npm run test:watch` while developing).

## Pull request checklist

- [ ] The change is described in the PR title and body.
- [ ] `npm run lint`, `npm run format:check`, `npm test` and `npm run build` pass.
- [ ] Screenshots are attached for UI changes.
- [ ] Documentation is updated when behaviour or setup changes.
- [ ] No secrets, credentials, or `.env` files are included.

## Reporting bugs

Open an issue with:

- Steps to reproduce
- Expected vs actual behaviour
- Browser and OS
- Screenshots or console errors if available

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
