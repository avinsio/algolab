# AlgoLab — initial implementation (0.1)
Local-first Python algorithm practice. This is an incomplete starter, not a production-validated release. Dependency installation was blocked by DNS in the generation environment; build and browser tests have not run.

## Run
Node 22 recommended. `npm install`, `npm run dev`, `npm test`, `npm run build`. For browser tests run `npx playwright install chromium` then `npm run e2e`. Commit the generated package-lock.json after successful installation.

## Deploy
Create an empty GitHub repository named `algolab`, push this directory to its main branch, and select GitHub Actions in Settings > Pages. Intended URL: https://avinsio.github.io/algolab/. Relative assets and hash routing support project Pages. No repository was created or published.

## Data
Dexie IndexedDB stores notes, drafts, attempts and review dates. Settings use localStorage. Settings page exports progress JSON, CSV and Markdown. JSON restore validates records and rejects duplicates; it replaces progress, not preferences. Browser storage does not sync and can be lost. Keep backups. No progress is committed to GitHub.

## Curriculum
Edit src/curriculum.ts to add unique canonical slugs, titles and level assignments. Links are unverified. Current library contains 71 external problems, not 300. No copied problem statements. Generic coaching prompts are not problem-specific hints. Topic pages are study scaffolds, not complete lessons. Python drafts are plain text; use local Python or official judges.

## Outstanding work
Full topic lessons, visualizations, original problem-specific hints, verified links/ratings, 300-problem curriculum, mastery dimensions, adaptive scheduling, contest integration, full mock rubric, syntax highlighting, worker execution, accessibility audit and production testing remain outstanding. No job or rating guarantees.
