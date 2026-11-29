# Changelog

## 1.6.0 (2026-11-29)

- New docs 23 to 26, from a live member portal and home-screen app: smart launch and screen memory, self-healing styling and stale-publish reload, file uploads, and mobile / PWA / embedded polish.
- Data layer and dedup: `owner` lists are per browser session (upsert by a stable id or email, merge on read); public rows can only be changed by the visitor who created them (append-only log for shared admin content); unique membership numbers are claimed once and never reused.
- Build and publish: when the person has asked (or given standing approval), always publish after verifying; check that nobody published a newer version; confirm the live link; apps must recover from HTTP 423 and from a CSS host that failed to load.
- Sign-in, UI and metadata: slim mobile sign-up, homepage calls to action that lead with a free entry, hide the install toast on auth and admin screens, `apple-touch-icon` and title on every route, automatic retries and a Try again on every section.

## 1.5.0 (2026-11-26)

- License is now MIT for the whole playbook, so partners can rebrand and resell it. Copies keep the copyright and permission notice.
- PLAYBOOK.md and App-Builder-Playbook.pdf are no longer committed. CI builds them on every push and pull request, and attaches them to each GitHub release. The link to share is now the latest-release download link.
- White-label: the docs say [Your Platform] instead of a brand name.
- Added SECURITY, CODE_OF_CONDUCT, issue templates and a pull request template.

## 1.4.0 (2026-11-25)

- Renamed the repository from app-builder-community to micro-app-builder (old links redirect). Title, links and build scripts updated.
- LICENSE is now the official CC BY 4.0 text, so GitHub detects it.
- Topics, description and homepage set.

## 1.3.0 (2026-11-25)

- One shareable PDF, `App-Builder-Playbook.pdf`, rebuilt on every push; README now gives one link to share.

## 1.2.0 (2026-11-25)

- Businesses are called **sub-accounts** everywhere (was "workspace").
- README: "Before you start: create your account" and "Which link to use" (people, AI agents, coding agents).
- New `AGENTS.md` (where an AI agent starts) and `llms.txt` (short index for AI tools).

## 1.1.0 (2026-11-25)

- Platform-neutral: generic names for sub-accounts, builder steps and data calls; link domains as placeholders; platform specifics move to a private add-on.
- New doc 21: integration routes (Connector Hub first with sign-in redirect, direct API with server-side secrets, MCP for the AI).
- New doc 20: one prompt to a finished app, with device bridges for phone-only data.
- Case study anonymised; lessons kept.
- Added licence, contributing guide, check script and GitHub workflow.

## 1.0.0 (2026-11-25)

- First version, written from the Ads Hub build: 20 docs, 4 templates, single-file `PLAYBOOK.md`.
