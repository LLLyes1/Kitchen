# Kitchen Local Versioning

## Branches

- `main`: stable local baseline. Keep it clean and only fast-forward it after a task has been verified.
- `codex/dev`: day-to-day integration branch for local development.
- `codex/<topic>`: short-lived task branches for larger features or risky edits.

## Commit Rhythm

- Keep one logical change per commit.
- Use clear prefixes: `feat`, `fix`, `refactor`, `docs`, `chore`.
- Commit before large rewrites, data refreshes, or bulk content updates.

## Recommended Local Flow

1. Start from `codex/dev`.
2. For a larger task, create `codex/<topic>` from `codex/dev`.
3. Make focused commits while working.
4. After the task is checked, merge or fast-forward back into `codex/dev`.
5. Promote `main` only when the current state is worth keeping as a stable checkpoint.

## Useful Recovery Commands

- Check current state: `git status --short --branch`
- Review recent history: `git log --oneline --decorate -10`
- Inspect a file before rollback: `git diff -- path/to/file`
- Restore one file from the last commit: `git restore --source=HEAD -- path/to/file`
- Create a manual milestone tag: `git tag milestone/<name>`

## Current Repository Defaults

- Line endings are normalized by `.gitattributes`.
- Local `core.autocrlf` is disabled for this repo to avoid noisy Windows line-ending diffs.
- Local `pull.ff=only` prevents accidental merge commits during pull.
- Local `fetch.prune=true` removes stale remote-tracking refs when remotes are added later.
- Local `rerere.enabled=true` helps Git remember conflict resolutions.
