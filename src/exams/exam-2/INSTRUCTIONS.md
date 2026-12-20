# Exam 2: Orders dashboard (3 points)

**Time box:** 45 minutes. **Page:** http://localhost:3000/exam-2

Support reported these problems. Find the cause of each one and fix it.

1. **Cart:** clicking "+ Keyboard" does nothing.
2. **Cart:** the total is always $0.00.
3. **Session timer:** it gets to 1 and stops.
4. **Session timer:** once it moves again, in dev it counts faster than one second per second.
5. **Orders:** click "pending", then quickly click "shipped". Sometimes the list shows pending orders under the "shipped" filter.
6. **Notes:** remove the first note. The text left on screen is wrong.

## Rules

- Fix the cause, not the symptom. Don't turn off React Strict Mode.
- Keep the fix small. Don't rewrite the components.
- Don't silence TypeScript or ESLint (`any`, `@ts-ignore`, `eslint-disable`). When you finish, `npm run check` has no warnings.
- For each bug, add one or two lines to `FIXES.md` in this folder: what was wrong and why your fix works.

## Scoring (3 pts)

0.5 per bug: 0.25 for a correct fix, 0.25 for a correct explanation in `FIXES.md`.
