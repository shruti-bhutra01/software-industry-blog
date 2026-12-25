# Oktacon blog

Developer portal built with the original Next.js 16.5.3 project, React and CSS.

## Local setup (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. The Home page is a developer portal; Blog is a separate editorial index of twelve technical articles with individual readable pages, topic filters, search, sorting and browser-local bookmarks. The navigation also includes four product documentation spaces, a deliberately empty Downloads page and a training catalogue. Training course/program links open a Stay tuned page. Product and course details are placeholders pending company-approved content.

```powershell
npm.cmd run lint
npm.cmd run build
```

## Social sharing metadata

All site-wide metadata is exported by `app/layout.js`: page title, description, Open Graph, Twitter/large-image preview, publisher, site name, and image metadata. The original preview artwork is `public/images/oktacon-preview.jpg` (1200 × 630).

**Do not share localhost or a private IP address expecting a preview.** Messaging services cannot access your local development server. Deploy the website to a public HTTPS address without a sign-in wall.

After deployment:
1. Copy `.env.example` to `.env.local` for local configuration, or set `NEXT_PUBLIC_SITE_URL` in the hosting provider's environment settings.
2. Set it to the actual public origin, such as `https://your-oktacon-deployment.example` (replace with the real URL; do not use the sample domain). Vercel's production URL is also supported as a fallback.
3. Redeploy/rebuild. The public URL must return HTTP 200 for the page and for `/images/oktacon-preview.jpg`.
4. View the deployed page source and look for `og:title`, `og:description`, and `og:image`. The image URL must be absolute and publicly accessible.
5. Share the deployed link. Platforms control preview presentation and caching, so previously shared URLs may retain an older preview.

The metadata is independent of client-side JavaScript; it is emitted in prerendered HTML.

## Routes

- `/` — developer resource portal
- `/blog` — 12 original sample technical articles
- `/blog/[slug]` — individual article pages
- `/docs` — Oktacon CRM, Oktacon CMS, BrandSync, spendsence
- `/docs/[product]` — product documentation placeholder
- `/downloads` — page heading, no downloads added
- `/training` — sample training catalogue and programs
- `/training/[slug]` — Stay tuned page

No backend, database, account system or real enrollment/payment features are included.
