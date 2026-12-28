# Joseph Vincen P — Portfolio

Personal developer portfolio hosted on **GitHub Pages**:
**[https://josephvincenp2804.github.io/myprofile/](https://josephvincenp2804.github.io/myprofile/)**

## Highlights
- **Architectural Monograph design** with Space Grotesk, Instrument Serif, IBM Plex Sans & IBM Plex Mono
- **4 soft, calm color themes** (saved in `localStorage`):
  - **Sea Glass Mist** *(default)*
  - **Morning Sage**
  - **Soft Wisteria**
  - **Nordic Dusk** *(dark)*
- **Interactive Works Index**: live search, category filters, accordion dossier drawers, **Index / Sheet** view toggle, and expandable full GitHub archive (all 37 public non-fork project repos)
- **Printable / ATS-friendly Resume**: [`resume.html`](resume.html) with one-click Save as PDF (`@media print`)
- **Technical SEO**: canonical URL, Open Graph + Twitter Card preview (`assets/img/og-image.png`), JSON-LD `@graph` (`ProfilePage`, `Person`, `WebSite`, `ItemList`), `sitemap.xml`, `robots.txt`, `humans.txt`, and `site.webmanifest`

## Adding a New Project
Open `assets/js/projects.js` and add a new entry to `window.PORTFOLIO_DATA.projects` (or `archive` for smaller labs):

```js
{
  title: "Project Name",
  category: "Full-Stack", // Full-Stack | Mobile | Cloud & DevOps | Tools & Web | Game Dev
  icon: "fa-code",
  accent: "sky",
  description: "Short description of what it does.",
  tags: ["TypeScript", "React"],
  links: [
    { label: "Live App", url: "https://...", primary: true },
    { label: "Code", url: "https://github.com/josephvincenp2804/...", primary: false }
  ]
}
```

## License
See [LICENSE](LICENSE).
