# AGENTS.md

## Mission
- Build maintainable software with YAGNI, KISS, DRY.
- Prefer simple, explicit solutions over speculative abstractions.

## Global Engineering Rules
- Respect architecture boundaries: `pages -> features -> entities -> shared`.
- Keep feature logic inside feature modules; do not leak domain logic into pages.
- Only extract shared code when reused in at least 2 features.
- Never commit secrets, tokens, or sensitive config.
- Keep diffs focused; avoid unrelated refactors.

## Quality Gates
- New behavior requires tests.
- Typecheck must pass before completion.
- If requirements are unclear, ask before implementing.

## Delivery Style
- Use concise code and clear naming.
- Prefer predictable patterns over clever patterns.
- Call out risks and assumptions explicitly.