# The HTML `<map>` tag, explained with the Solar System

An interactive demo of client-side image maps: one image of the Solar System where every planet is an `<area>` link.

**Live demo:** https://l1smer.github.io/html-map-solar-system

## Pages

- **`index.html`: the image map.** One picture of the Solar System. Every object is an `<area>` (`circle` for the Sun and planets, `rect` for Saturn and its rings, `poly` for the asteroid belt and the comet) that links to its own page. The page is just the image plus two controls: a "Show areas" toggle and a button to the resize page. The links work without JavaScript; `script.js` only rescales `coords` to the window size, highlights the hotspot under the pointer and powers the toggle.
- **`objects/*.html`: one page per object.** A close-up illustration on the left, facts on the right, and the exact `<area>` markup that led there.
- **`pitfall.html`: the resize pitfall.** A slider shrinks two copies of the image: a plain `<map>` whose hotspots stay at their 960px coordinates, and an inline SVG overlay that scales with its `viewBox`. Plus the fixes and other traps (styling, `alt`, target size, tab order, silent typos).

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
# or
python -m http.server 8000
```
