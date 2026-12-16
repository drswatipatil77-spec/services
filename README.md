# Identity Studio website

Plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html` home page · `services.html` services page (five clickable options)
- `app.js` service names, intro text and bullet points (edit here)
- `style.css` design · `images/` logo and photos

## Add real photos
Put photos in `images/` with these exact names and they replace the illustrations automatically:
`professional-media.jpg`, `personal-media.jpg`, `profiles.jpg`, `shoot.jpg`, `looks.jpg`
(4:3 landscape, about 1600×1200, under 400 KB each). Use photos you own or have permission to use.

## Deploy
**GitHub:** create a repo, upload all files, then Settings > Pages > Deploy from branch > `main` / root.
**Netlify:** Add new site > Import from GitHub (or drag the folder onto app.netlify.com/drop). No build command; publish directory `.`
**Domain:** in Netlify, Domain management > Add `identitystudio.in` and follow the DNS steps.
