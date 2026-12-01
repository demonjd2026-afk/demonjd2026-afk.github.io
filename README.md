<div align="center">

# Jayanth Dolai, Forward Deployed Engineer

[![Live site](https://img.shields.io/badge/live-demonjd2026--afk.github.io-ff5b2e?style=flat-square)](https://demonjd2026-afk.github.io/)
[![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)](https://pages.github.com/)
[![Last commit](https://img.shields.io/github/last-commit/demonjd2026-afk/demonjd2026-afk.github.io?style=flat-square&color=6fe3ff)](https://github.com/demonjd2026-afk/demonjd2026-afk.github.io/commits/main)
[![Three.js](https://img.shields.io/badge/three.js-0.187-9d8cff?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-5fd68a?style=flat-square)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-1.3-ffc53d?style=flat-square)](https://lenis.darkroom.engineering/)
[![No build step](https://img.shields.io/badge/build%20step-none-a3a4c8?style=flat-square)](#run-it-locally)

[![The portfolio's opening screen: the name JAYANTH DOLAI in wide type in front of a dotted globe](docs/preview.png)](https://demonjd2026-afk.github.io/)

**[Open the live site](https://demonjd2026-afk.github.io/)**

</div>

My personal portfolio. It covers my roles at Optum / UnitedHealth Group, the platform work I shipped there, my certifications, hackathon builds, contest entries and side projects.

## What is in it

Every section is its own set piece.

| Section | What happens |
| --- | --- |
| Opening | Two gates swing apart and light pours through before the page appears. |
| Hero | A dotted globe you can drag, with bloom, orbiting satellites and a signal that spreads from my route across India. Click the name and it blows away as dust, then drifts back. |
| About | The statement lights up word by word as you scroll. Beside it hangs my Forward Deployed Engineer badge on a lanyard: drag it, let go, and it swings. |
| Changelog | My roles drawn as a commit graph, with tags, a branch for university, and a version number that changes as you pass each role. |
| Work | Live tiles: pods rolling over to Kubernetes, a Java version counter, packages travelling to the cloud, an Airflow graph lighting up, a pipeline and a scanner fixing findings. |
| Stack | Four layers drawn in isometric view that pull apart as you scroll. |
| Certifications | A dock of companies; pick one and its certifications are dealt as cards with a foil that follows the pointer. |
| Hackathons | Seven cards that stack as you scroll, each with its own colour and animated drawing. |
| Contests | Rows that fill with colour from the side the pointer enters. |
| Side projects | Browser windows with small live charts that tilt toward the pointer. |
| Contact | A running line that speeds up with your scroll, and one large button. |

Across the whole page:

- **Jump to anything.** <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> or <kbd>/</kbd> searches sections, repositories, live apps and contest entries.
- **Achievements.** Eight things to find, such as spinning the globe or swinging the badge. They are kept in the visitor's own browser.
- **Play the tour.** One button scrolls through everything, opening each certification deck on the way.
- **Dark and light themes**, switched with a circular reveal and remembered between visits.
- **Works without the extras.** Text paints before any 3D loads, reduced-motion settings are respected, and the page reads fully without WebGL.

## How it is put together

![Architecture diagram: page files, behaviour scripts, content and vendored libraries, with the four run-time steps of load, open, scroll and draw](docs/architecture.png)

| Path | What it holds |
| --- | --- |
| `index.html` | Markup for the ten sections, the opening gates and the dialogs. |
| `assets/js/data.js` | All content: roles, work, stack, certifications, hackathon builds, contests, side projects, the globe route and the achievements. |
| `assets/js/app.js` | Renders every section from `data.js` and runs its behaviour: gates, snap, badge physics, commit graph, tiles, dock, cards, palette, theme, tour. |
| `assets/js/globe.js` | The Three.js globe: land dots, signal shader, route arcs, satellites, bloom. |
| `assets/js/art.js` | Hand-built SVG illustrations for the work tiles, hackathon cards, project windows and certification emblems. |
| `assets/js/land.js` | Land positions for the globe, packed from Natural Earth data. |
| `assets/css/site.css` | Design tokens, both themes, layout and all CSS-driven motion. |
| `assets/vendor/` | GSAP with ScrollTrigger and ScrambleText, Lenis and a trimmed Three.js bundle, served from this repository. |
| `assets/fonts/` | Anybody, Instrument Sans and Geist Mono as variable fonts. |
| `docs/` | Images used by this README. |

## Update the content

Everything shown on the site comes from [`assets/js/data.js`](assets/js/data.js). Add a certification, a hackathon build or a project there and the page, the counts and the command palette pick it up.

## Run it locally

There is no build step. Serve the folder with any static server:

```bash
git clone https://github.com/demonjd2026-afk/demonjd2026-afk.github.io.git
cd demonjd2026-afk.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` straight from disk will not work, because browsers block JavaScript modules on `file://` pages.

## Deployment

GitHub Pages serves the `main` branch from the repository root. Pushing to `main` updates the live site within a minute or two.

## Credits

Built with [Three.js](https://threejs.org/) (MIT), [GSAP](https://gsap.com/) (GSAP standard licence) and [Lenis](https://lenis.darkroom.engineering/) (MIT). Globe land data from [Natural Earth](https://www.naturalearthdata.com/) (public domain). Fonts: [Anybody](https://fonts.google.com/specimen/Anybody), [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono), all under the SIL Open Font License.

## Contact

[LinkedIn](https://www.linkedin.com/in/jayanth-dolai-7b115213a/) · [GitHub](https://github.com/demonjd2026-afk)
