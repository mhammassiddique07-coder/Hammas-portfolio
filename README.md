# Tahir Sarfraz – Portfolio (React + Tailwind CSS)

A React + Vite + Tailwind CSS rebuild of the WordPress/Elementor site `my-portfolio`.
Same pages, copy, contact details and images, with no WordPress, PHP or database needed.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # serve the built site locally
```

Needs Node 18+.

## Where things are

| What | Where |
| --- | --- |
| All text, contact info, skills, projects, blog posts, FAQ | `src/data/site.js` |
| Pages (Home, About, Portfolio, Contact, Blogs, post) | `src/pages/` |
| Header, footer, buttons, form, accordion, video popup | `src/components/` |
| Images and the demo video | `public/images/`, `public/videos/` |
| Fonts and colors | `index.html` (Roboto), `tailwind.config.js` |

Routes: `/`, `/about`, `/portfolio`, `/contact`, `/blogs`, `/blogs/:slug`.
The old WordPress URL `/contect` redirects to `/contact`.

## Things to do before going live

1. **Contact form.** WordPress used MetForm, which stored entries in the database. A static React site has no
   backend, so the form posts to whatever URL you put in `VITE_FORM_ENDPOINT`
   (copy `.env.example` to `.env`; Formspree, Getform, Basin or your own API all work).
   With no endpoint set, the form opens the visitor's email app with the message filled in.
2. **Hosting.** Any static host works (Netlify, Vercel, Cloudflare Pages, Hostinger).
   Because the site uses client-side routes, configure a fallback to `index.html`:
   - Netlify: add `public/_redirects` containing `/*  /index.html  200`
   - Vercel: add a `vercel.json` rewrite of all paths to `/index.html`
   - Apache/Hostinger: an `.htaccess` that rewrites unknown paths to `index.html`
3. **Projects.** The WordPress site showed the same Triofy card four times. Only one distinct project exists, so
   `projects` in `src/data/site.js` has one entry. Add your other practice projects there.
4. **Blog.** Two WordPress posts had the same title, so they are merged into one post. Add more posts to `posts`.
5. **Stats.** Home says "5+ Practice Projects" (kept from the original); the Portfolio page counts the
   projects in `site.js`. Update either to match.

## Notes on the conversion

- Elementor's black/white look, section order and copy are kept. Icon images became SVG icons (lucide-react,
  react-icons) so they stay sharp and light.
- Images were converted to WebP (the project folder is about 8 MB, down from about 340 MB in the WordPress uploads).
  The Triofy demo video was re-encoded to 7 MB.
- The "learning journey" slider (a WPCode snippet using Swiper) is now a plain CSS scroll-snap row on small
  screens and a 3-column grid on desktop, with no slider library.
- The FAQ accordion starts closed, matching the WordPress snippet that auto-closed it.
- The Contact page showed the phone number as `032607767745` (an extra digit). This version uses `0326 0776745`
  everywhere, matching the Home page and the call link.
- Left out on purpose: WordPress admin, comments, UpdraftPlus, Hustle popups, Elementor and the Royal addons.
"# Hammas-portfolio" 
