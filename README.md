# Minimal Portfolio

A clean, minimal portfolio site with a soft, muted color scheme and a light/dark theme toggle.

## Features
- Responsive layout with clean, minimal styling
- Light/Dark theme toggle (persists via localStorage)
- Custom theme icons (sun/moon SVGs)
- Accessible focus states and semantic structure
- Simple sections: About, Skills, Projects, Contact

## File structure
- `index.html` — main page (default theme: light)
- `style.css` — responsive styles with CSS variables for light/dark themes
- `script.js` — small interactions (theme toggle + dynamic year)
- `assets/` — SVG assets
	- `profile.svg` — placeholder avatar
	- `favicon.svg` — site icon
	- `theme-light.svg` — sun icon
	- `theme-dark.svg` — moon icon

## Run locally
You can open `index.html` directly in a browser, or use a simple local server (recommended).

PowerShell (Windows):

```powershell
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Customize
- Name and tagline: edit the branding block in `index.html`.
- About: update the copy in the `#about` section. It currently lists “Currently working on”.
- Skills: update items in the `#skills` list.
- Projects: edit cards in the `#projects` grid. You can add or remove cards easily.
- Contact email: change the address in the `#contact` section (currently `daakshpatel1@gmail.com`).
- GitHub link: the Projects section includes a note linking to your profile.

Theme defaults:
- The default theme is set on the `<html>` element via `data-theme="light"`.
- The toggle persists user preference in `localStorage` and swaps icons (`assets/theme-light.svg` / `assets/theme-dark.svg`).
- To change the default, switch the attribute in `index.html` and the fallback in `script.js`.

## Deploy
Any static hosting works (GitHub Pages, Netlify, Vercel). Upload the folder or connect the repo and set the site root to the project directory.

