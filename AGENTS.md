# webtestnew — IXARA test repo

## Tech Stack
- React 19 + TypeScript strict + Vite + Tailwind CSS v3
- Package manager: pnpm
- Deploys to https://ixaracare.github.io/webtestnew/ via Actions on MAIN1 push

## Commands
- Install: `pnpm install`
- Dev: `pnpm dev` (localhost:5173)
- Build: `pnpm build`
- Lint: `pnpm lint`

## Skills (read from ~/Work/_toolkit/skills/ and ~/Work/ixara/skills/)

Always loaded:
- `security-rules` — never read .secrets/ or .env*
- `code-standards` — modularity, imports, types, tests, error handling

Context-specific:
- `scope-planner` — any task >100 LOC or >3 files
- `submit-pr-for-claude-review` — opening PRs
- `handoff-to-claude` / `handoff-from-claude` — Claude ↔ local bridges
- `scaffold-react-component` — IXARA design system

## PR Discipline
- One concern per PR, 400 line / 10 file ceiling
- Target: MAIN1, no direct pushes
- PR title: [area] concise imperative description
- Tests OR docs per PR
- Reviewer uses different model than implementer

## Project-Specific Rules
- Contact form is client-side only. Don't wire to a real backend without approval — compliance/privacy surface area.
- Don't commit secrets, .env, or PII.
- Don't upgrade dependencies unprompted.
- Pricing values ($8 monthly, $6.67 annual) match IXARA's actual pricing — verify with user before changing.
- "IXARA" always uppercase. "Ixchel" is the goddess name.
