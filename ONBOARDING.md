# ONBOARDING.md

Welcome, Maimuna!

Welcome to the ds360 codebase. This onboarding document will help you get set up, pick your first tasks (bugfixes & UI improvements), and walk through the branching/PR and commit conventions we follow.

Project quick elevator pitch
- ds360 is a small Next.js site used to demonstrate UI components and navigation flows. Your tasks will focus on bugfixes and UI improvements on the demo and homepage.

Who you are
- Beginner in Next.js. This guide assumes you know basic JavaScript/React and are learning Next.js app routes and components.

Quickstart (no dev container required)
- Install dependencies: `npm install` or `pnpm install`
- Run locally: `npm run dev` (or `pnpm dev`) and open http://localhost:3000
- Preview the demo page at `/page-demo` or the deployed demo if available (check the repo README for deployment link)

Where to look first (important files)
- `app/page.tsx` — homepage with sections and anchors
- `app/page-demo.tsx` — demo page showing components and examples
- `app/ui/navbar.tsx` — navigation component (likely where anchors/links are handled)
- `app/ui/responsive-nabar.tsx` — responsive nav behavior
- `app/ui/features/*` — UI feature components

First tasks and issues
- Start with the saved issue: [Fix Navigation in Demo Page: Make Navbar Section Links Work](https://github.com/RogueMutant/ds360/issues/3) — this fixes navigation behavior when using the navbar from the demo page.
- Additional beginner-friendly task ideas: small button style cleanups, spacing fixes, accessibility improvements. Ask the mentor before changing global styles.

Branching & PR rules (updated)
- ALWAYS create your own branch for work and base it on `dev`.
- Branch name rule: use the task title in kebab-case (lowercase, words separated by `-`) and a short prefix if helpful. Examples:
  - Task: "Fix Navigation in Demo Page" → Branch: `fix-navigation-in-demo-page`
  - Task: "Update Button Styles" → Branch: `update-button-styles`
  - For very small quick fixes you can use `fix/` or `feat/` prefixes if you prefer (optional): `fix/navigation-demo`
- Steps:
  1. Ensure your local `dev` is up to date: `git checkout dev && git pull origin dev`
  2. Create the branch from `dev`:  
     `git checkout -b <branch-name>`  
     (e.g., `git checkout -b fix-navigation-in-demo-page`)
  3. Push your branch: `git push -u origin <branch-name>`
  4. Open a Pull Request with the target branch set to `dev`.
- Never push directly to `dev` or `main`. Always open PRs from your own branch.

Commit message guidelines (Conventional Commits)
- Use Conventional Commits for both commits and PR titles. Examples:
  - `fix(nav): correct demo page anchor routing`
  - `feat(ui): improve button focus states`
  - `docs(onboarding): update instructions`
- Keep each commit focused and atomic.

PR checklist (what we expect on each PR)
- Description: explain the problem, what you changed, and why
- Link the issue(s) you are addressing (e.g., `Closes #3`)
- Screenshots or GIFs for UI changes
- Tests (if applicable) or manual verification steps
- Label your PR appropriately
- Add the reviewer or mentor in the PR description (e.g., `@RogueMutant`)

How to verify UI changes
- Run the app locally and navigate to the page(s) you changed
- Use DevTools to inspect styles and responsiveness
- Ensure keyboard navigation and basic accessibility (focus states)

Who to ask for help
- Mentor: @RogueMutant (GitHub)
- Ask questions in PR comments or open issues if you need help. Tag your mentor in the PR description.

Good first PR idea (starter task)
- Fix Navigation in Demo Page: Make Navbar Section Links Work — see issue #3. This is a focused bugfix and a great first contribution.

Notes & expectations
- Keep changes small and well-explained. We review PRs quickly and provide feedback.
- If you’re unsure about a change, create a draft PR and request a review.

Welcome again, Maimuna — happy hacking!
