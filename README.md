# ustpn-website

Website for the US Tamil Professionals Network (USTPN), ustpn.org.

A static site: plain HTML, CSS and JavaScript with no framework and no build
step. Edit the files, refresh the browser.

## Local setup

Requirements:

- Python 3 (for the local server), or any other static file server
- Node.js 18 or newer, only if you regenerate the kolam artwork
- Git

Run the site locally:

```bash
git clone https://github.com/kvinothkumar/ustpn-website.git
cd ustpn-website
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173 in a browser. Any static server works; for
example `npx serve .` serves the same folder.

Serve over HTTP rather than opening the HTML files directly. The contact form
uses `fetch`, which browsers block on `file://` URLs.

Two things behave differently locally than on the live host:

- Clean URLs such as `/events` are handled by `.htaccess` rewrite rules, which
  only run under Apache. Locally, use the full file name: `/events.html`.
- The 404 fallback to `index.html` is also an Apache rule and does not apply.

## Project layout

```
index.html, chapters.html, events.html, faq.html,
sponsor.html, tech.html, contact.html   # pages
css/styles.css                          # all styles
js/main.js                              # footer year, contact form
js/events.js, js/events-data.js         # events page and its data
js/tech.js, js/tech-data.js             # Tech and AI page and its reading list
assets/                                 # logo, partner logos, hero video and poster
tools/kolam.mjs                         # regenerates the kolam line art in every page
.htaccess                               # Apache rewrites, https redirect, cache headers
robots.txt, sitemap.xml
```

## Editing content

- **Events:** edit only `js/events-data.js`. Events move from Upcoming to Past
  on their own once the date has passed. The file starts with a commented
  example entry.
- **Tech reading list:** edit only `js/tech-data.js`. Newest first.
- **Kolam artwork:** the SVG kolam blocks in each page are generated. After
  changing `tools/kolam.mjs`, run `node tools/kolam.mjs` from the repo root
  to rewrite the KOLAM blocks in every page.

## Contact form

The site has no backend. By default the join form builds an email to
`contact@ustpn.org` and opens it in the visitor's email app. To submit
directly instead, set `CONTACT_ENDPOINT` in `js/main.js` to a form service
URL that accepts a JSON POST.

## GitHub Pages

The `main` branch is published with GitHub Pages at:

https://kvinothkumar.github.io/ustpn-website/

Every push to `main` redeploys the site within a minute or two. Pages is
configured in the repository settings under Pages, with the source set to
"Deploy from a branch", branch `main`, folder `/ (root)`. Two files exist
for Pages:

- `_config.yml` lists the files Pages must not publish: `README.md`,
  `tools/`, `.htaccess` and `.gitignore`. The pages themselves have no
  front matter, so Pages copies them unchanged.
- `404.html` sends unknown addresses to the home page, matching the Apache
  `ErrorDocument` rule in `.htaccess`.

Pages serves clean URLs such as `/ustpn-website/events` by looking up
`events.html`, so links work the same as on Apache. `.htaccess` is not
published or used by Pages.

To serve the Pages site at ustpn.org instead of the github.io address, add
a `CNAME` file containing `ustpn.org` to the repo root, then at the DNS
host point `ustpn.org` at GitHub's Pages IP addresses and `www` at
`kvinothkumar.github.io`, and turn on "Enforce HTTPS" in the Pages
settings. Until then the canonical URLs and sitemap still point at
ustpn.org.

## Deploying to Apache hosting

Upload the contents of this folder to the web root of any Apache host, such
as GoDaddy cPanel or Bluehost. `.htaccess` redirects to https, serves clean
URLs and sets cache headers. The hero video in `assets/` is about 7.5 MB, so
keep it in place but avoid adding more large media to the repo.

## Fonts

Pages load the Anek Tamil typeface from Google Fonts, so a network
connection is needed for the intended typography.
