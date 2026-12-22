# drmeghashrivastava.github.io

Personal academic website of Dr. Megha Shrivastava, built with Jekyll and served by GitHub Pages at <https://drmeghashrivastava.com/>.

## Updating content (no design code needed)

| To change | Edit |
|---|---|
| Name, title, affiliation, biography, CV, email, profile links | `_data/profile.yml` |
| Education, appointments, fellowships, awards, teaching, service | `_data/cv.yml` |
| Research interests | `_data/interests.yml` |
| Conceptual contributions (Research page) | `_data/concepts.yml` (add `summary:` to show an explanation; `art:` picks the illustration in `_includes/concept-art.html`) |
| Working papers and ongoing research (Research page, right column) | `_data/working_papers.yml` (theme, question, title) |
| Supervised student projects (Research page, right column) | `_data/supervision.yml` |
| Publications | `_data/publications.yml` |
| Talks, conferences, policy work | `_data/engagements.yml` |
| Menu | `_data/navigation.yml` |

Any field left empty (`""`) is simply not shown. Each data file has a commented example to copy.

**Portrait:** `assets/img/portrait-square.jpg` (homepage circle, 640 × 640) and `assets/img/portrait.jpg` (About page, 4:5). Replace the files to change the photo.

**CV:** replace `assets/files/Megha-Shrivastava-CV.pdf` with the new PDF (same file name). The public copy omits the phone number.

**Fellowships page:** each fellowship in `_data/cv.yml` takes a `color:` (cobalt, jade, saffron, berry or navy), a `city`/`country`, and a `stop:` number that places it on the route in the page header (oldest = 1). The first entry gets the large tile. Add `current: true` for a "Current" badge.

**Featured publication on the homepage:** add `featured: true` to its entry.

## Previewing locally

```bash
bundle install
bundle exec jekyll serve --config _config.yml,_config_dev.yml
```

The second config file shows dashed placeholder frames wherever information is still missing. Placeholders never appear on the published site.

## Structure

- `_layouts/`, `_includes/`: page templates and reusable pieces
- `_sass/`: styles. `_tokens.scss` holds the colours, fonts and spacing
- `assets/fonts/`: self-hosted Cormorant Garamond, Source Sans 3 and Inter (SIL Open Font License, licences alongside)
- `assets/js/site.js`: mobile menu and header state only

## Publishing

GitHub Pages builds from the `main` branch (Settings → Pages → Deploy from a branch → `main` / root). The repository must stay named `drmeghashrivastava.github.io`; renaming it takes the site offline.

**Custom domain:** `drmeghashrivastava.com` is registered at Spaceship, whose DNS records point to GitHub Pages. The `CNAME` file holds the domain name and must not be deleted. The old address, <https://drmeghashrivastava.github.io/>, redirects to the new one.
