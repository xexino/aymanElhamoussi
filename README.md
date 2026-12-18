# Ayman El Hamoussi · Data & AI Engineer

Personal portfolio: a fast, static, single-page site built with **Next.js 14** and plain CSS.

## Edit the content

All the text (profile, experience, featured project, skills, earlier work, education) lives in
[`src/data/profile.js`](src/data/profile.js). You can change it without touching any component code.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deploy

The build is a fully static export (`out/`), so it can be hosted on Vercel, Netlify,
GitHub Pages or any static host. On Vercel, import the repository and keep the defaults.
