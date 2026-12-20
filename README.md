# meghashrivastava.github.io

Personal academic website of Dr. Megha Shrivastava, built with Jekyll and served by GitHub Pages at <https://meghashrivastava.github.io/>.

## Updating content (no design code needed)

| To change | Edit |
|---|---|
| Name, title, affiliation, introduction, CV, email, profile links | `_data/profile.yml` |
| Research interests | `_data/interests.yml` |
| Research projects (one file each) | `_projects/*.md` |
| Publications | `_data/publications.yml` |
| Fellowships, talks, conferences, policy work | `_data/engagements.yml` |
| Menu | `_data/navigation.yml` |

Any field left empty (`""`) is simply not shown. Each data file has a commented example to copy.

**Portrait:** save as `assets/img/portrait.jpg` (4:5, at least 900 × 1125 px, under 300 KB) and set `portrait: "/assets/img/portrait.jpg"` in `_data/profile.yml`.

**CV:** save as `assets/files/cv.pdf` and set `cv: "/assets/files/cv.pdf"`.

**Featured publication on the homepage:** add `featured: true` to its entry.

**Linking a project to interests:** list interest `id`s from `_data/interests.yml` under `themes:` in the project file. The research map on the homepage updates itself.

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

GitHub Pages builds from the `main` branch: repository Settings → Pages → Source: Deploy from a branch → `main` / root.
