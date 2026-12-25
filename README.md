# Personal Website

The portfolio site of Danielle Idzi, a computer science student at Marquette University.

**See it live: https://didzi1.github.io/PersonalWebsite/**

It is built with plain HTML, CSS and JavaScript. There is no framework and no build step.

## Highlights

- Line art of the Seattle and Milwaukee skylines, drawn in code as SVG
- Light and dark mode, which follows the visitor's device and remembers their choice
- An interactive Hoan Bridge on the Projects page with five light shows
- Layouts for phones, tablets and computers, plus a print style

## Run it on your computer

1. Clone or download this repository.
2. Open `index.html` in a browser.

There is nothing to install. An internet connection is needed only to load the fonts.

## Where things are

| File | What it does |
|---|---|
| `index.html` | The text, all seven pages and the landmark drawings |
| `css/base.css` | Colors, fonts, top bar and buttons |
| `css/pages.css` | Layout of each page, plus the footer |
| `css/photos.css` | Photo previews and the pop-up viewer |
| `css/skyline.css` | The line art, the skyline and the page headers |
| `css/bridge.css` | The Light the Bridge scene |
| `css/print.css` | How the site looks on paper |
| `js/tabs.js` | Switches between pages |
| `js/photos.js` | Opens photos at full size |
| `js/bridge.js` | The bridge light shows |
| `js/mode.js` | The light and dark switch |
| `img/` | Photos |

## Making changes

- **Text:** edit `index.html`. Each page starts with a comment, such as `EXPERIENCE`.
- **Colors:** edit the top of `css/base.css`. Every color has a name there, such as `--pop` for the accent.
- **Light shows:** each show is a short function in `js/bridge.js`.
- **Style order:** keep the stylesheets in the same order in `index.html`, because later files override earlier ones.

GitHub Pages publishes the `main` branch, so anything pushed there goes live within a few minutes.
