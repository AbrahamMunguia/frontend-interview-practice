# Exam 3: Button system (1 point)

**Time box:** 30 minutes. **Page:** http://localhost:3000/exam-3

Design gave us tokens and a button spec. Today `Button.tsx` uses inline styles and hardcoded values.

## Your task

1. Put the tokens below in `src/styles/_tokens.scss`.
2. Rebuild `Button` with a SCSS module that only uses those tokens. No inline styles, no raw hex values.
3. Support every variant, size and state in the spec.
4. Redesign the props and type them. The current ones are hard to read and typed as `any`. Update `ButtonShowcase.tsx` to show every variant and size.

## Tokens

| Token | Value |
| --- | --- |
| Primary | `#2563eb`, hover `#1d4ed8` |
| Danger | `#dc2626`, hover `#b91c1c` |
| Neutral text | `#1f2933` |
| Border | `#cbd2d9` |
| Surface | `#ffffff` |
| Focus ring | `#93c5fd`, 3px |
| Spacing | 4, 8, 12, 16, 24 px |
| Radius | 6px |
| Font size | sm 13px, md 15px, lg 17px |

## Button spec

- Variants: primary (filled), secondary (outline with border token), danger (filled), ghost (text only).
- Sizes: sm, md, lg.
- States: hover, visible keyboard focus, disabled (no hover, not clickable).
- Can stretch to full width.
- Any other native button prop (`type`, `aria-*`, `onClick`) still works.

## Scoring (1 pt)

| Points | What we look at |
| --- | --- |
| 0.25 | Tokens defined once and used everywhere. |
| 0.25 | Variants and sizes in SCSS without repeating yourself (maps, mixins or similar). |
| 0.25 | Hover, focus-visible and disabled states. |
| 0.25 | A clear, typed props API that still accepts native button props. |
