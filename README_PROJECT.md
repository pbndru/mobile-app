mobile-app — Family Phone (Project README)

This repository contains planning, wireframes, and early scaffolding for a family-focused mobile experience (iOS and Android).

Key files
- `instructions.md` — product requirements, auth flow, screens, and acceptance criteria.
- `assets/wireframes/` — SVG wireframes for Child Home and Parent Home.

Quick start (if using Expo / React Native)
```bash
# Install dependencies
npm install

# Start dev server (open Expo dev tools)
npx expo start

# Run on Android emulator or device
npx expo run:android

# Run on iOS simulator (macOS only)
npx expo run:ios
```

Contributing
- Branch from `main`: `git checkout -b feature/your-feature`
- Commit and push: `git push origin feature/your-feature`
- Open a Pull Request against `main` (web UI or GitHub CLI).

PR tips
- Title example: `chore: rewrite instructions.md — structured auth flow`
- Body should summarize changes, affected files, and testing steps.

Next steps
- Finalize `instructions.md` and accept the current rewrite.
- Create API/profile model and minimal backend prototype.
- Scaffold a small Expo app that switches UI by role (Parent / Child).

If you want, I can scaffold the API model or a React Native starter and open a PR with the changes.