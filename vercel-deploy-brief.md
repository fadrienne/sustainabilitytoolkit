# Vercel deploy brief: Sustainability Toolkit offer

## For Claude Code

You are deploying a small static site to Vercel. Four HTML files, already built and final. Your job is deployment plumbing only: renames, internal links, the form key, and Vercel config. Do not redesign, restyle, or rewrite any page content, layout, or CSS. Every line of these pages was decided deliberately. If something looks like it could be improved visually, leave it and move on.

## The files

Four self-contained HTML files. Each carries its own inline CSS. The three detail pages also carry an inline form script.

- `Sustainability-Toolkit-Offer.html` is the main offer page. It has three "Get this Package" buttons that link to the three detail pages.
- `toolkit-only.html` is the Package 01 detail page. It has a request form and an "all packages" back-link.
- `toolkit-onboarding.html` is the Package 02 detail page. Same structure.
- `toolkit-support.html` is the Package 03 detail page. Same structure.

The detail-page forms submit to Web3Forms through a `fetch` to `https://api.web3forms.com/submit`, using a hidden `access_key` field. That field currently holds the placeholder `YOUR_WEB3FORMS_ACCESS_KEY`. The forms only send from a served URL, meaning `vercel dev` on localhost or the deployed site. They do not send from a file opened directly off disk. There is a built-in fallback: if a send fails, the form shows the visitor a message telling them to email connect@francescaadrienne.com, so a request is never silently lost.

## Web3Forms key (already embedded)

The Web3Forms access key is already inserted in all three detail pages:

    2b4c6088-e83b-432a-b783-9be8b9993595

If you are working from a fresh copy of the files that still shows `YOUR_WEB3FORMS_ACCESS_KEY`, replace that placeholder with the key above. Same key in all three files. Web3Forms only delivers submissions to a verified email, so confirm the verification link Web3Forms sent to connect@francescaadrienne.com has been clicked before relying on the forms.

## Hosting assumption

This assumes the offer is served at the root of a domain or subdomain, for example offer.francescaadrienne.com or a standalone domain. The internal links below are root-absolute on that basis. If the plan is instead to host under a subpath such as francescaadrienne.com/toolkit, those links need the subpath prefix and additional Vercel rewrites. If that is the case, stop and flag it rather than guessing.

## Tasks, in order

### 1. Project folder
Put the four HTML files together in one folder. That folder is the Vercel project root. There is no build step and no framework. It is a plain static site.

### 2. Rename the entry page
Rename `Sustainability-Toolkit-Offer.html` to `index.html`.

### 3. Point internal links at clean paths
In `index.html`, change the three package button links:

- `href="toolkit-only.html"` becomes `href="/toolkit-only"`
- `href="toolkit-onboarding.html"` becomes `href="/toolkit-onboarding"`
- `href="toolkit-support.html"` becomes `href="/toolkit-support"`

In each of the three detail pages, change the back-link:

- `href="Sustainability-Toolkit-Offer.html"` becomes `href="/"`

### 4. Confirm the form key
The key should already be present in all three detail pages. Confirm each file contains `2b4c6088-e83b-432a-b783-9be8b9993595` in its hidden `access_key` field. If any file still shows `YOUR_WEB3FORMS_ACCESS_KEY`, replace it with that key.

### 5. Vercel config
Create `vercel.json` in the project root:

    {
      "cleanUrls": true,
      "trailingSlash": false
    }

This serves the pages at extensionless paths, so `/toolkit-only` rather than `/toolkit-only.html`.

### 6. Deployment (the owner does this in the browser, not you)
The owner already deploys through the Vercel dashboard, so do not run CLI deploys such as `vercel` or `vercel --prod`. Your job ends when the files are prepared. Support whichever route the owner uses:

- Git import: initialise a git repo in the folder, commit all four HTML files and vercel.json, and help the owner push it to their GitHub. They import the repo in the Vercel dashboard, and future updates redeploy on push.
- Vercel Drop (drag and drop): leave the folder ready with all four HTML files and vercel.json inside it. The owner drags the folder into Vercel.

Either way, vercel.json must be included in what gets deployed, since it produces the clean URLs the internal links depend on.

### 7. Test and domain (the owner does this)
After deploying, the owner opens the vercel.app URL Vercel returns, checks every link, submits all three forms, and confirms three emails land at connect@francescaadrienne.com, one per package. Only after that does the owner attach the custom domain in the dashboard and update DNS at the registrar. Do not announce or share the site until those three test emails have arrived from the deployed URL.

## Do not

- Do not restyle, re-layout, or reword any page. No visual changes of any kind.
- Do not alter the form fields, the fetch call, or the email fallback logic.
- Do not add analytics, cookie banners, tracking, or other scripts unless explicitly asked.
- Do not turn this into a rebuild. The pages are done.
- Do not try to validate the Web3Forms key with a server-side request or curl. The free plan rejects those by design; the forms only submit from a browser, and that is the only valid test.

## Optional, only if explicitly requested

The three detail pages carry an identical inline stylesheet, and the main page carries its own. A lot of it overlaps: the colour tokens, the base type, the footer, the price table. To make future edits easier, that shared CSS could be pulled into one `styles.css` linked from all four pages. This is a genuine refactor, not a copy-paste. If it is done, confirm every page renders identically to before, and note that the pages will then only render correctly when served, not when opened as loose files. Skip this for the first deploy unless asked for it directly.
