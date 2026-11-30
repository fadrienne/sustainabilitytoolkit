# Session handoff: Vercel redeploy of Sustainability Toolkit offer

Paste this at the start of the next session so Claude has full context.

## Where things stand (2026-09-03)

**Deploy-prep work (per `vercel-deploy-brief.md`) is DONE** — see prior section below, unchanged.

**Pivoted approach: git + GitHub, not the Vercel CLI.** Last session's blocker (Node/npm not
installed, so `npm i -g vercel` failed) is why this session switched to a git-based path instead:
push to GitHub, then connect that repo to the *existing* live Vercel project via its dashboard.

Progress made this session:
1. `git init` in this folder — done.
2. Added `.gitignore` excluding `.claude/` (local tool state) and `Design System.zip` (redundant
   packaged copy of the already-tracked `Design System/` folder) — done.
3. `git add -A` + initial commit — **done**. Commit `bd75ad4` on `master`, 56 files, message
   "Initial commit: Sustainability Toolkit offer pages and Design System".
4. Owner created an empty private GitHub repo: `https://github.com/fadrienne/sustainabilitytoolkit`
5. Owner confirmed running (via `!` prefix, after Claude was blocked by the auto-mode classifier
   from pushing without explicit confirmation — pushing to a remote is a "visible to others" action):
   ```
   git remote add origin https://github.com/fadrienne/sustainabilitytoolkit.git
   git branch -M main
   git push -u origin main
   ```

## Blocker hit this session

**Shell became completely unresponsive again** — same unresolved symptom as last session. Both
Bash and PowerShell tool calls stopped returning even for trivial commands (`echo hello`,
`Write-Output "ping"`), timing out or getting killed. This started right after the `git push`
command ran in the background.

Checked: **no visible popup/dialog on screen** (owner confirmed) — so it's probably not a stuck
GitHub Credential Manager / browser-auth window this time, unlike the winget/UAC case last
session. Cause still unconfirmed. Session was restarted (again) to clear it.

**Unknown as of this handoff:**
- Whether `git remote add` / `git branch -M main` / `git push` actually completed before the
  shell froze, partially completed, or didn't run at all.
- Whether the repo at `https://github.com/fadrienne/sustainabilitytoolkit` has any commits yet.
- Whether `git push` needed (and is still waiting on) GitHub authentication — this machine has
  likely never authenticated git to GitHub before, so the first push may need `gh auth login` or
  a Git Credential Manager sign-in flow that requires the owner's direct interaction.

## Next steps for the new session

1. **Sanity-check the tool shell first** — trivial command, confirm responsive.
2. Run `git status`, `git remote -v`, `git log --oneline -3` in this folder
   (`C:\Users\USER\Documents\projects\SustainabilityToolkit`) to see exactly what state the repo
   is actually in — don't assume the push completed or failed.
3. If no remote/push happened yet: re-run (with owner's explicit confirmation, since it's a push
   to a remote):
   ```
   git remote add origin https://github.com/fadrienne/sustainabilitytoolkit.git
   git branch -M main
   git push -u origin main
   ```
   If this hangs again, it's likely genuinely waiting on GitHub credentials — consider having the
   **owner** run the push themselves via the `!` prefix so they can see/handle any auth prompt
   directly, rather than routing it through a tool call.
4. Once pushed: **owner** goes to the Vercel dashboard, opens the **existing already-live**
   project (do NOT use "Add New Project" / Vercel Drop — that creates a duplicate, which is
   explicitly not wanted), and under Settings → Git, connects
   `https://github.com/fadrienne/sustainabilitytoolkit`.
5. Trigger a deploy (push a commit, or manually redeploy from the dashboard) and confirm the live
   site now serves the updated `index.html` with the three renamed offer pages.
6. After deploy: owner opens the returned URL, checks all links, submits all three forms, confirms
   three emails land at connect@francescaadrienne.com (one per package) before attaching the
   custom domain or announcing the site.

## Reference

- Project folder: `C:\Users\USER\Documents\projects\SustainabilityToolkit`
- GitHub repo (private): `https://github.com/fadrienne/sustainabilitytoolkit`
- Original brief: `vercel-deploy-brief.md` in that folder (still useful for the "Do not"
  constraints — no restyle, no CLI validation of the Web3Forms key via curl, etc.)
- Web3Forms access key: `2b4c6088-e83b-432a-b783-9be8b9993595`, verified email
  `connect@francescaadrienne.com`

## Prior session's Vercel MCP detour (parked, not pursued further)

Earlier this session, before pivoting to git, there was an attempt to get Vercel's MCP server
usable directly from Claude Code (`claude mcp add --transport http vercel https://mcp.vercel.com
--scope user`). It's registered in the user-wide config but shows "Needs authentication" and no
tools ever loaded in-session. Not pursued further once the git/GitHub path became the plan — not
needed for this deploy, but the config entry is still there if useful later.

## Prior session's Node/npm + Vercel CLI attempt (superseded)

- Node.js/npm is **not installed** on this Windows machine, so `npm i -g vercel` fails immediately.
- Two `winget install -e --id OpenJS.NodeJS.LTS` attempts both failed at the UAC prompt (once
  stalled indefinitely in a non-interactive shell, once cancelled by the owner).
- This is why the plan moved to git + GitHub + Vercel's Git integration instead of the CLI.
