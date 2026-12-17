# The HTML `<map>` tag, explained with the Solar System

An interactive demo of client-side image maps: one image of the Solar System where every planet is an `<area>` link.

**Live demo:** https://l1smer.github.io/html-map-solar-system/ (after GitHub Pages is enabled, see below)

## Pages

- **`index.html`: the image map.** One picture of the Solar System. Every object is an `<area>` (`circle` for the Sun and planets, `rect` for Saturn and its rings, `poly` for the asteroid belt and the comet) that links to its own page. The page is just the image plus two controls: a "Show areas" toggle and a button to the resize page. The links work without JavaScript; `script.js` only rescales `coords` to the window size, highlights the hotspot under the pointer and powers the toggle.
- **`objects/*.html`: one page per object.** A close-up illustration on the left, facts on the right, and the exact `<area>` markup that led there.
- **`pitfall.html`: the resize pitfall.** A slider shrinks two copies of the image: a plain `<map>` whose hotspots stay at their 960px coordinates, and an inline SVG overlay that scales with its `viewBox`. Plus the fixes and other traps (styling, `alt`, target size, tab order, silent typos).

## Project structure

```
index.html                 the image map
script.js                  optional coords rescaling + hover highlight
pitfall.html, pitfall.js   resize pitfall demo
objects/                   11 object pages
styles.css                 shared styles
assets/solar-system.svg    the illustration used by <img usemap>
assets/objects/            close-up illustrations
assets/stars.svg           starfield behind the full-page image
assets/favicon.svg
media/map-tag-demo.mp4           video 1: clicking objects and opening their pages
media/map-tag-resize-pitfall.mp4 video 2: the resize pitfall
```

No build step and no dependencies: plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
# or
python -m http.server 8000
```

## Publish with GitHub Pages

1. Create a repository named `html-map-solar-system` on GitHub and push this folder to it.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/html-map-solar-system/`.

If you pick a different repository name, update the GitHub link in the header of every page (search for `html-map-solar-system`).

## Notes

Planet sizes and distances are not to scale. Facts are rounded: distances in astronomical units (AU), where 1 AU is the average Earth to Sun distance.
