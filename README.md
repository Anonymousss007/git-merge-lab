# Git Merge Lab

A minimal Vite + React app built to explore GitHub's three pull request merge strategies with zero merge conflicts.

## Run Locally

```bash
npm install
npm run dev
```

## Practice Branches

All three feature branches touch separate files under `src/features/` and are auto-loaded by `src/App.jsx`, so they can be merged in any order without conflicts:

| Branch | Suggested Merge Strategy |
| :--- | :--- |
| `feature/quote-card` | Create a merge commit |
| `feature/notes-list` | Squash and merge |
| `feature/theme-toggle` | Rebase and merge |

## Inspect the Graph

```bash
git log --graph --oneline --all --decorate
```
