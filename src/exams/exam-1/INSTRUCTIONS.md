# Exam 1: Team directory (6 points)

**Time box:** 90 minutes. **Page:** http://localhost:3000/exam-1

The people team wants a directory of everyone in the company. A teammate started it in
`TeamDirectory.tsx`, but it is one big component and only half works.

## Your task

Turn it into a directory you would be happy to ship.

1. Show the users from the API, with clear loading, error and empty states. The API fails sometimes. The user should be able to retry.
2. Search must go through the API (`q` param), not filter on the client. Don't send a request on every keystroke.
3. Add pagination (`page`, `limit`).
4. Clicking a person opens a detail panel. The list does not include `email`, `bio`, `skills`, `location` or `startedAt`. Get them.
5. Split the UI into components and move data logic out of the view. Decide the structure and the names.
6. Remove every `any`. The API types are in `src/types`. Use them, extend them, or add your own.

You may create any files and folders you want. No new npm packages.

## API

Credentials: user name `123`, user key `123`.

`GET /api/users?q=&page=1&limit=10`

```json
{ "data": [{ "id": 1, "name": "", "role": "", "team": "", "active": true }],
  "page": 1, "limit": 10, "total": 48, "totalPages": 5 }
```

`GET /api/users/:id` returns `{ "data": { ...fullUser } }` or `404`.

Both endpoints are slow on purpose. `/api/users` returns `503` about 1 in 8 times. Add `&fail=1` to force it.

## Scoring (6 pts)

| Points | What we look at |
| --- | --- |
| 0.5 | Both endpoints authenticate correctly. |
| 1 | Request states: loading, error with retry, empty. No stale or out-of-order results. |
| 1.5 | Component design: small components, clear props, reusable pieces. |
| 1 | Search and pagination through the API, search does not fire on every keystroke. |
| 1 | Detail panel loads the full user and handles its own loading and error. |
| 0.5 | Data fetching lives in a custom hook (or similar), not in the view. |
| 0.5 | Naming and types. Clear names, typed props and responses, no `any`. |

Be ready to explain your choices.
