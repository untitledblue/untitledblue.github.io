# Alexis Phillips - Character Sheet Portfolio

An original, responsive HTML/CSS portfolio for **Alexis Phillips (@untitledblue)**. It uses game-inspired labels (character, skill tree, quest log) to present real professional experience without invented ratings, achievement counts, or claims of production AI deployment.

## Files
- `index.html` - all content, semantic landmarks, and CSS-only fictional UI illustrations.
- `styles.css` - layout, theming, responsive breakpoints, motion preferences, and print styling.
- `script.js` - progressive enhancement: filter illustrative projects, toggle themes, print profile.
- `assets/avatar.webp`, `assets/avatar-256.png` - illustrated portrait (character card, favicon, link preview).
- `.nojekyll` - optional marker to avoid Jekyll processing on GitHub Pages.

No frameworks,  package installs, cookies, analytics scripts, fonts, or external build tools required.

## Publish to GitHub Pages - main personal site

1. On [GitHub](https://github.com/untitledblue), create a **new public** repository named **`untitledblue.github.io`**. This exact name is for a user site. It is not the same as your profile README.
2. Place `index.html`, `styles.css`, `script.js`, `.nojekyll`, and `README.md` in the *repository root*. Keep the files together.
3. Commit to the default `main` branch.
4. Open **Settings > Pages** for that repository.
5. Under **Build and deployment**, select **Deploy from a branch**; choose **main** and **/(root)**, then save.
6. Check the Pages panel and visit **https://untitledblue.github.io/** when GitHub reports the site is published.
7. In your [GitHub profile settings](https://github.com/settings/profile), optionally add that URL to the Website field.

Official references:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Alternative - keep a project site

A public repository called `softlaunchlab` was visible on your GitHub profile when this site was assembled. If you choose to publish **there instead**, first review and preserve its existing files; don't overwrite existing content without making a decision. A Pages project site for `softlaunchlab` would normally be at `https://untitledblue.github.io/softlaunchlab/`. These files use relative links, so either mode works. **No repository was modified or published by this deliverable.**

## Preview locally

Open `index.html` directly in a browser. Or from this directory run `python3 -m http.server 8000`, then visit `http://localhost:8000/`. Python is optional; this is a static site.

## Customize

**The easiest edits are in `index.html`:**

| Update | Find |
| --- | --- |
| Tagline and intro | `Creative systems. Human experiences.` |
| Name and current title | `Alexis Phillips`, `Communications Senior Specialist` |
| Skill tags | `id="skills"` |
| Work/project explanations | `id="work"` and four `.project` cards |
| Work history | `id="history"` |
| Social profiles | `id="connect"` |
| Overall palette | CSS variables at top of `styles.css` |

**Public sharing rules:** As drafted, all case-study art is invented CSS-only UI; titles like "Signal", "Atlas", "Flow", and "Kit" are fictional. The descriptions are based on broad professional activities, not published projects. Do not add employer screenshots, internal URLs, confidential docs, logos, personnel details, AI instructions/knowledge bases, or unapproved assets. Check with employer policies before elaborating on internal work.

**Claims policy:** The following previously discussed figures were intentionally omitted because their definitions/individual attribution were not independently established: 1,048 assets, 684 completed projects, employee 'reach' of 58,000+, and one million monthly platform interactions. Do not publish them without supporting source data. Prototype, assessment, and exploratory work is not described as production deployment.

**Role dates:** The page calls 2024-2026 a **creative technology focus**. It does not assert your official Workday title began in 2024. Earlier career periods are grouped as foundational skill chapters rather than making unverified job-title/date claims. Confirm role-effective dates and historical titles before publishing a full dated resume.

## Accessibility notes

Implemented: semantic headings, skip link, descriptive links, keyboard-accessible buttons, focus-visible outlines, `lang="en"`, responsive single-column layouts, content visible when JavaScript is disabled, `prefers-reduced-motion`, an accessible status for case-study filters, descriptive labels on illustrative art, and print styles.

Still recommended: manually test at 320px and 200% zoom, keyboard through `Tab` / `Shift+Tab`, a screen reader, desktop/mobile Safari/Chrome/Firefox, and run an accessibility scanner. Automated checks do not certify WCAG conformance.

## Source/content provenance

All site visual elements are original CSS. Text is drafted from Alexis's role history and user-reviewed descriptions of 2024-2026 work. The page identifies Baker Hughes solely as an employer, and includes no proprietary screenshots or reproductions from internal documents. Neither Baker Hughes nor GitHub sponsors or endorses the site.

## License

This bundle is meant for Alexis Phillips to edit and publish as a personal portfolio. Other contributors should ask Alexis before reusing personal biography and career content.
