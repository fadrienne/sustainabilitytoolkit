# Session handoff: Vercel redeploy of Sustainability Toolkit offer

Paste this at the start of the next session so Claude has full context.

## Where things stand

**Deploy-prep work (per `vercel-deploy-brief.md`) is DONE.** All four files in this folder are ready:
- `index.html` (renamed from `Sustainability-Toolkit-Offer.html`) — its three "Get this Package" buttons now link to `/toolkit-only`, `/toolkit-onboarding`, `/toolkit-support`.
- `toolkit-only.html`, `toolkit-onboarding.html`, `toolkit-support.html` — back-links point to `/`, and the Web3Forms `access_key` field holds `2b4c6088-e83b-432a-b783-9be8b9993595` in all three.
- `vercel.json` created with `{"cleanUrls": true, "trailingSlash": false}`.

No content, layout, CSS, or form logic was touched — only renames, links, and the Vercel config, per the brief's constraints.

## What the owner actually wants now (supersedes the brief's "owner deploys via dashboard" instruction)

Dragging the folder into **Vercel Drop creates a brand-new project**, which is not wanted. The owner wants to **update the existing Vercel project's source and redeploy** — i.e. push the updated files (including the new `index.html`) into the project that's already live, not spin up a duplicate.

That requires either:
- **Vercel CLI** linked to the existing project (`vercel link` then `vercel --prod`), or
- a **git push** if that existing project is already connected to a GitHub repo (need to check whether it is — unknown as of this handoff).

The CLI route is what we were pursuing.

## Blocker hit this session

Node.js/npm is **not installed** on this Windows machine, so `npm i -g vercel` fails immediately (`npm: command not found`).

Attempts to install Node via `winget install -e --id OpenJS.NodeJS.LTS`:
1. First attempt (run by Claude in a background shell) stalled indefinitely on the Windows UAC elevation prompt — nothing to click since it ran in a non-interactive sandboxed shell.
2. Second attempt (user ran it themselves via `! winget install ...`) reached the UAC prompt but was **cancelled** (installer log: "You cancelled the installation", exit code 1602).
3. After that, Claude's own shell tool (both Bash and PowerShell) became unresponsive — even trivial commands like `echo hello` hung and had to be killed. Cause unconfirmed: possibly a lingering dialog blocking the console, possibly an unrelated tool-session issue. Unresolved when this session ended.

## Next steps for the new session

1. **Sanity-check the tool shell first** — run a trivial command (e.g. `echo hello`) before anything else, to confirm the environment is responsive this time.
2. **Check if Node ended up installed anyway**: `Test-Path "$env:ProgramFiles\nodejs\node.exe"` or `node --version`.
3. If not installed: have the **user** run `winget install -e --id OpenJS.NodeJS.LTS` themselves (via the `!` prefix so they see and can approve the UAC prompt) — and this time **click Yes**, don't cancel it.
4. Once Node/npm are present: `npm i -g vercel`.
5. `vercel login` — interactive, user must do this themselves (browser-based auth).
6. In `C:\Users\USER\Documents\projects\sustainabilitytoolkit`, run `vercel link` — interactive, **must select the existing/already-live project**, not create a new one.
7. `vercel --prod` to deploy the updated files into that existing project.
8. After deploy: owner opens the returned URL, checks all links, submits all three forms, confirms three emails land at connect@francescaadrienne.com (one per package) before attaching the custom domain or announcing the site.

## Reference

- Project folder: `C:\Users\USER\Documents\projects\sustainabilitytoolkit`
- Original brief: `vercel-deploy-brief.md` in that folder (still useful for the "Do not" constraints — no restyle, no CLI validation of the Web3Forms key via curl, etc.)
- Web3Forms access key: `2b4c6088-e83b-432a-b783-9be8b9993595`, verified email `connect@francescaadrienne.com`
