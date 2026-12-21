# Sanjaykumar U — Portfolio

A detailed, fully static, human-crafted developer portfolio built with React, Tailwind CSS v4, **Inter**, and **IBM Plex Mono**.

There are no animations, modals, drawers, search/filter widgets, theme toggles, contact forms, or synthetic SVG illustrations — every project, system pipeline, metric, internship, degree, certification, and skill from `src/data/portfolioData.js` is presented directly on the page.

## Layout & Sections

- **Sticky Left Sidebar** — Identity, location, availability, section contents, key facts, and direct contact links.
- **Overview** — Engineering profile summary, current MCA program note, key metrics, and three core focus areas derived from the portfolio projects.
- **Featured Engineering Work (3 Dossiers)** — Full structured breakdowns for **AI Hand Sign Translator**, **Crypto Market Intelligence** (Live on Vercel), and **Stock Forecast Dashboard**, including a 5-stage system pipeline, metrics strip, implementation highlights, and tech stack.
- **Complete Repository Index** — At-a-glance table covering all **7 GitHub repositories**.
- **Additional ML & Data Science Projects (4 Cards)** — Detailed cards for Credit Card Fraud Detection, Movie Recommendation System, House Price Prediction, and Flower Species Classification.
- **Experience, Education & Certifications** — Internship timeline (SYNTEXCHUB, TCS), academic cards (MCA, BCA), and credentials (Coursera, KGiSL College).
- **Technical Skills** — Structured 6-category grid with all listed technologies.
- **Contact** — Direct email, phone, GitHub (and LinkedIn if added), and location.

## Adding Your Public LinkedIn URL

In `src/data/portfolioData.js`, set `linkedin` under `PROFILE`:

```js
linkedin: 'https://www.linkedin.com/in/your-public-profile-slug',
```

## Run & Build

```bash
npm install
npm run build   # Builds static bundle into dist/
npm run dev     # Serves dist/ locally at http://127.0.0.1:5173
```

## Print / PDF Export

Press `Ctrl+P` in any browser to save a clean print-formatted résumé version.
