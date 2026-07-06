# Undated

A minimal static blog. Write posts from your phone or laptop through
a simple form at `/admin` — no terminal, no git commands day-to-day.
Netlify builds and deploys automatically every time you hit publish.

## One-time setup (do this once, from any computer)

You'll need this once to wire everything together. After this, every
future post is written entirely from a phone browser.

**1. Create the GitHub repo**
- Create a new repo on GitHub (e.g. `undated`).
- Push this project to it:
  ```
  git init
  git add .
  git commit -m "Initial site"
  git branch -M main
  git remote add origin https://github.com/<you>/undated.git
  git push -u origin main
  ```

**2. Connect it to Netlify**
- Netlify → "Add new site" → "Import an existing project" → pick the repo.
- Build command and publish directory are already set via `netlify.toml`
  (`npx @11ty/eleventy` → `_site`), so Netlify picks them up automatically.

**3. Turn on Netlify Identity + Git Gateway**
This is what lets the `/admin` form commit to GitHub on your behalf,
without you ever touching git yourself.
- In your Netlify site dashboard: **Identity → Enable Identity**
- Then: **Identity → Settings → Registration → set to "Invite only"**
  (so random people can't sign up to your admin panel)
- Then: **Identity → Services → Git Gateway → Enable Git Gateway**
- Then: **Identity → Invite users** → invite your own email

**4. Update the site URL in the CMS config**
Open `src/admin/config.yml` and replace `your-site-name.netlify.app`
(both `site_url` and `display_url`) with your actual Netlify URL.
Commit and push this one small change.

**5. Accept your invite**
Check your email, click the invite link, set a password. You're in.

## Writing a post, day-to-day (phone or laptop)

1. Go to `yoursite.netlify.app/admin` in any browser.
2. Log in (first time only — it remembers you after).
3. Click **New Post**.
4. Fill in the form: title, date, type (serious/light), 1–2 topics,
   excerpt, and the body in the markdown editor. Upload a cover image
   directly if you want one, or leave it blank.
5. Hit **Publish**. That's it — it commits to GitHub and Netlify
   rebuilds the live site within a minute or two.

No YAML to type, no filenames to think about, no git.

## Writing a post by hand instead (optional, if you're on a laptop and prefer a text editor)

Everything above is just a friendly form sitting on top of plain
Markdown files — you can always skip the form and write a file
directly in `src/posts/` if that's ever faster for you:



```
src/
  posts/
    posts.json          ← applies to every post automatically:
                           sets the layout + the /posts/<slug>.html URL
    my-post.md           ← YOU write these
  _includes/
    base.njk             ← page shell: head, header, dark mode, footer
    post.njk              ← article wrapper: title, date, cover, tags
  _data/
    tags.js               ← the canonical short list of broad tags
  index.njk               ← home page, auto-lists every post
  about.njk
  404.njk
  css/style.css
  js/  (main.js, theme-init.js, theme-toggle.js)
.eleventy.js               ← build config
netlify.toml
```

## Writing a new post

Create a new file in `src/posts/`, e.g. `src/posts/my-new-post.md`:

```md
---
title: My New Post
date: 2026-07-10
topics: [Culture]
excerpt: One or two lines shown on the home page.
cover: https://example.com/some-image.jpg
coverAlt: Short alt text for the cover image
coverCaption: Optional caption shown under the cover image
---

Write the body in plain Markdown. `**bold**`, `*italic*`, `## Heading`,
`[links](https://...)` all work as usual.

For anything the site's design specifically supports — a pulled quote,
a captioned figure, or the little ↗ external-reference link style —
drop in the raw HTML directly, Markdown passes it through untouched:

<blockquote>
A pulled quote looks like this.
</blockquote>

<figure>
  <img src="https://example.com/photo.jpg" alt="..." />
  <figcaption>Caption text.</figcaption>
</figure>

Referencing an outside source: <a class="ref-link" href="https://example.com">this link</a> gets the ↗ marker automatically.

<div class="refs">
  <h3>References &amp; further reading</h3>
  <ol>
    <li><a href="https://example.com">Source name</a></li>
  </ol>
</div>
```

That's the whole workflow. No other file needs to change — the home
page, the tag filter, and the reading-time estimate are all generated
from this frontmatter automatically.

**Frontmatter fields:**
- `title` — required
- `date` — `YYYY-MM-DD`, required, controls sort order
- `topics` — array of 1–2 tags, pick from `src/_data/tags.js`
- `excerpt` — one or two lines, shown on the home page
- `type` — `serious` (default) or `light` — controls the small dot colour next to the date
- `cover`, `coverAlt`, `coverCaption` — all optional; omit `cover` entirely for no image

## Adding a new tag

Edit `src/_data/tags.js`. Keep the list short (5–8 max) — it's meant
to stay a coarse filter, not a full taxonomy. `Uncategorised` is a
deliberate catch-all for anything that doesn't cleanly fit.

## Local preview

```
npm install       # one-time
npm start         # serves the site locally with live reload
```

## Deploying

1. Push this repo to GitHub.
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo.
   Build command and publish directory are already set via `netlify.toml`
   (`npx @11ty/eleventy` → `_site`), so Netlify picks them up automatically.
3. Every `git push` rebuilds and redeploys the site.

## What's intentionally left out of v1

- No search box — worth adding once the archive grows past ~20 posts.
- No RSS feed yet — cheap to add once the post list is stable
  (Eleventy has a standard plugin for this).
- No comments/analytics — add a privacy-respecting analytics script
  (Plausible or self-hosted Umami) if you want visit data.
