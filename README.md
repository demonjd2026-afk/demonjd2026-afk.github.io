<div align="center">

# Jayanth Dolai, Forward Deployed Engineer

[![Live site](https://img.shields.io/badge/live-demonjd2026--afk.github.io-ff5b2e?style=flat-square)](https://demonjd2026-afk.github.io/)
[![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)](https://pages.github.com/)
[![Last commit](https://img.shields.io/github/last-commit/demonjd2026-afk/demonjd2026-afk.github.io?style=flat-square&color=6fe3ff)](https://github.com/demonjd2026-afk/demonjd2026-afk.github.io/commits/main)
[![Three.js](https://img.shields.io/badge/three.js-0.187-8e7bff?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-5fd68a?style=flat-square)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-1.3-ffc53d?style=flat-square)](https://lenis.darkroom.engineering/)
[![No build step](https://img.shields.io/badge/build%20step-none-a9a8cf?style=flat-square)](#run-it-locally)

[![The portfolio's opening screen: the name JAYANTH DOLAI in wide type in front of a portal of light](docs/preview.png)](https://demonjd2026-afk.github.io/)

**[Open the live site](https://demonjd2026-afk.github.io/)**

</div>

My personal portfolio. It covers my roles at Optum / UnitedHealth Group, the platform work I shipped there, my certifications, hackathon builds, contest entries and side projects.

## What makes it different

- **One particle core follows you down the page.** A cloud of 34,000 points sits behind the content and reshapes itself for each section: a portal tunnel for the introduction, a rising spiral for the career changelog, a cluster lattice for platform work, orbit rings for certifications, a seven-node constellation for the seven hackathon builds, and a closing gate for contact. It takes each section's colour, moves aside for the text, and reacts to the pointer and to clicks.
- **The name is a variable font you can press.** Each letter narrows as the pointer comes close.
- **Snap the name.** Click it and the letters blow away as dust, then drift back into place.
- **Jump to anything.** Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> or <kbd>/</kbd> to search sections, repositories, live apps and contest entries.
- **Play the tour.** One button scrolls through every section, opening each certification group and hackathon build on the way. Any key or scroll stops it.
- **Dark and light themes**, switched with a circular reveal and remembered between visits.
- **Works without the extras.** Text paints before any 3D loads. Reduced-motion settings are respected, and the page still reads fully if WebGL is unavailable.

## How it is put together

![Architecture diagram: page files, behaviour scripts, the content file and vendored libraries, with the four run-time steps of load, scroll, tween and draw](docs/architecture.png)

| Path | What it holds |
| --- | --- |
| `index.html` | Markup. Each section carries the shape, colour and position the particle core takes while it is in view. |
| `assets/js/data.js` | All content: roles, work projects, stack, certifications, hackathon builds, contests, side projects. |
| `assets/js/app.js` | Renders the lists from `data.js` and runs the intro, scroll-linked type, command palette, theme switch and tour. |
| `assets/js/core.js` | The particle core: shape generation and the morphing shader. |
| `assets/css/site.css` | Design tokens, both themes and the responsive layout. |
| `assets/vendor/` | GSAP with ScrollTrigger, Lenis and Three.js, served from this repository. |
| `assets/fonts/` | Anybody, Instrument Sans and Geist Mono as variable fonts. |
| `docs/` | Images used by this README. |

## Update the content

Everything shown on the site comes from [`assets/js/data.js`](assets/js/data.js). Add a certification, a hackathon build or a project there and the page, the counts and the command palette pick it up. No other file needs to change.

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

Built with [Three.js](https://threejs.org/) (MIT), [GSAP](https://gsap.com/) (GSAP standard licence) and [Lenis](https://lenis.darkroom.engineering/) (MIT). Fonts: [Anybody](https://fonts.google.com/specimen/Anybody), [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono), all under the SIL Open Font License.

## Contact

[LinkedIn](https://www.linkedin.com/in/jayanth-dolai-7b115213a/) · [GitHub](https://github.com/demonjd2026-afk)
