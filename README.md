# Frontend Interview Practice

Hands-on exams for junior frontend developers. They look like normal day-to-day work:
consume an API, design components, fix bugs, build a small design system.

Stack: Next.js 14 (App Router), React 18, SCSS. Plain JavaScript.

## Run it

You need Node.js 18.18 or newer (`node -v`).

```bash
git clone https://github.com/AbrahamMunguia/frontend-interview-practice.git
cd frontend-interview-practice
npm install
npm run dev
```

Open http://localhost:3000.

## Exams

Do them in order. Each folder has an `INSTRUCTIONS.md`.

| # | Exam | Topic | Points | Time box |
| --- | --- | --- | --- | --- |
| 1 | [Team directory](src/exams/exam-1/INSTRUCTIONS.md) | API consumption + component design | 6 | 90 min |
| 2 | [Orders dashboard](src/exams/exam-2/INSTRUCTIONS.md) | Bug fixing, React 18 state and effects | 3 | 45 min |
| 3 | [Button system](src/exams/exam-3/INSTRUCTIONS.md) | Design system with SCSS | 1 | 30 min |
| | **Total** | | **10** | |

## Rules

- Work on your own branch: `git checkout -b <your-name>`.
- Commit as you go. Small commits with clear messages count.
- No new npm packages.
- Searching docs is fine. Be ready to explain every line you wrote.
- The starter code is not a model to copy. If something is badly named or badly structured, change it.

## Project map

```
src/
  app/            routes (pages + mock API under app/api)
  data/           mock data served by the API
  exams/          one folder per exam: starter code + INSTRUCTIONS.md
  styles/         shared SCSS (tokens for exam 3)
```
