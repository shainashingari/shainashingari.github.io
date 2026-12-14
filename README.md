# Shaina Shingari – Portfolio

Live site: https://shainashingari.github.io/

Visual communication designer portfolio, built as a desktop-style interactive page. Static files only: no build step, no server code.

## What's in this repository

| File | What it does |
|---|---|
| `index.html` | The page: title, description, social preview tags, structured data (JSON-LD) and a text version of the content for search engines and screen readers |
| `assets/` | Images (WebP), the Instrument Serif font and the JavaScript. Every path is relative, so it works on GitHub Pages as-is |
| `og-image.png` | Preview picture shown when the link is shared |
| `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` | Browser tab and home-screen icons |
| `robots.txt` | Allows all search engines and points to the sitemap |
| `sitemap.xml` | Lists the page for Google |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are (no Jekyll processing) |

## Publish on GitHub Pages

1. Sign in to GitHub with the account **shainashingari**. The account name must match the URL.
2. Create a new **public** repository named exactly **`shainashingari.github.io`**.
3. Upload everything in this folder to the root of the repository:
   - Use **Add file → Upload files** and drag all the files and the `assets` folder in, then click **Commit changes**.
   - `.nojekyll` is a hidden file. On a Mac, press **Cmd + Shift + .** in Finder to see it before dragging.
4. Go to **Settings → Pages**. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
5. After 1–2 minutes the site is live at https://shainashingari.github.io/.
   - The **Actions** tab shows the deployment.
   - **Settings → Pages → Enforce HTTPS** should be ticked (it is on by default for github.io).

## Before you submit to Google: replace the placeholders

These are still placeholder text. Each one lives in up to three places, which must match:
- **A:** what people see, in `assets/js/app.js`
- **B:** the hidden text version, in `index.html` inside `<main id="content">`
- **C:** the structured data, in `index.html` inside `<script type="application/ld+json">`

| Placeholder | Where |
|---|---|
| `Project 1`–`Project 4` names | A (`FOLDERS`, `SIDEBAR_PROJ`, `DESK`), B, C |
| `Project description` | A (`sub:` lines), B, C |
| Second About paragraph | A, B |
| Sticky note `Point 1`–`Point 8` | A (`TODO`) |
| Photos (`photo placeholder`, carousel cards) | A |
| Resume link | A: `const RESUME_URL = '';` |
| Trash file names `file_01`–`file_04` | A |

Also change `<lastmod>` in `sitemap.xml` to the date you publish.

## Google Search Console

1. Go to search.google.com/search-console → **Add property** → choose **URL prefix** → enter `https://shainashingari.github.io/`.
   (The "Domain" option needs a domain you own, so use URL prefix.)
2. Choose the **HTML tag** method. Copy the `<meta name="google-site-verification" …>` tag.
   Paste it in `index.html` on the line under `<!-- Google Search Console: paste your verification tag on the next line -->`. Commit, wait a minute, then click **Verify**.
3. Open **Sitemaps** and submit `sitemap.xml`.
4. Paste `https://shainashingari.github.io/` into **URL Inspection** at the top, then click **Request indexing**.
5. Check your work:
   - **Rich Results Test** (search.google.com/test/rich-results): no structured-data errors.
   - **PageSpeed Insights** (pagespeed.web.dev): speed, accessibility and mobile checks.
6. Indexing usually takes a few days to a few weeks. Search `site:shainashingari.github.io` to see whether the page is in.

## Ranking on your name

- Put `https://shainashingari.github.io/` in your Instagram bio, LinkedIn, Behance and email signature. Links from your own profiles are the strongest signal that the site is you.
- Use the same name, **Shaina Shingari**, everywhere.
- To link those profiles in the structured data too, add `"sameAs": ["https://…", "https://…"]` to the Person block.

## Privacy note

The phone number and email shown on the contact card are public: they are in the page, the text version and the structured data, so anyone (and Google) can read them. Remove the phone from all three places if you'd rather not publish it.
