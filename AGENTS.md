# AI agent workflow

This repository uses [gstack](https://github.com/garrytan/gstack) for AI-assisted product and engineering work.

## Install gstack for OpenAI Codex CLI

Install once on the developer machine:

```bash
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/gstack
cd ~/gstack
./setup --host codex
```

The Codex skills are installed under `~/.codex/skills/gstack-*/`.

## Required workflow

For non-trivial changes, load gstack and follow the appropriate sequence:

1. Product discovery or ambiguous feature request: `office-hours`
2. Scope and product review: `plan-ceo-review`
3. Architecture and implementation plan: `plan-eng-review`
4. Visual/UI work: `plan-design-review` or `design-review`
5. Implementation review: `review`
6. Browser validation: `qa` or `qa-only`
7. Security-sensitive changes: `cso`
8. Release preparation: `ship`

For end-to-end feature work, prefer:

```text
Load gstack. Run autoplan, implement the approved plan, run review, then run qa.
```

## Repository-specific constraints

- This is a static HTML/CSS/JavaScript website; do not add a framework or build system without explicit approval.
- Treat `index.html` as the production entry point.
- Keep changes accessible, responsive, and progressively enhanced.
- Preserve the current visual identity unless the task explicitly requests a redesign.
- Verify internal links, image paths, keyboard navigation, mobile layout, and browser console errors.
- Avoid duplicating edits across `index.html` and `iheel-homepage-v2.html` unless both files are intentionally maintained as mirrors.
- Never commit credentials, tokens, personal data, generated browser profiles, or local gstack installation files.

## Minimum completion checks

Before considering a change complete:

- Review the diff for unintended generated or duplicated content.
- Open the affected page in a browser and exercise the changed interaction.
- Check at desktop and mobile viewport widths.
- Confirm there are no new console errors or broken local assets.
- Summarize what changed, what was tested, and any remaining risks.
