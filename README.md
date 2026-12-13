# Pranay Chowdhury | Portfolio

A single-page, frontend-only portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide icons**.
No backend, database or admin panel. The contact form uses **Formspree**, and hosting is on **Vercel**.

## 1. Run it locally

Requires Node.js 18+ (Node 20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into /dist
npm run preview    # test the production build locally
```

## 2. Set up the contact form (Formspree)

The form only shows "success" when Formspree confirms the message was accepted. Until it is connected, it shows a clear error and points visitors to email/WhatsApp instead.

1. Create a free account at <https://formspree.io> and click **New Form**.
2. Set the form's email to `pranaychowdhury00@gmail.com`.
3. Copy the form ID, the part after `/f/` in `https://formspree.io/f/abcdwxyz`.
4. Put it in `.env.local` (create the file, it is git-ignored):

   ```
   VITE_FORMSPREE_FORM_ID=abcdwxyz
   ```

5. On Vercel, add the same variable under **Project > Settings > Environment Variables**.
6. Send a real test message from the live site and confirm it arrives. Confirm Formspree's first verification email if asked.

The form ID is public by design (it is visible in any website's network calls) and is not a secret key. No private keys are used anywhere in this project.

## 3. Set your site URL (SEO)

Set the live URL once so the canonical link, Open Graph tags, `sitemap.xml` and `robots.txt` are correct:

```
VITE_SITE_URL=https://your-real-domain.vercel.app
```

Put it in `.env.local` and in Vercel's environment variables, or edit the placeholder in `.env`.
Before sharing on LinkedIn, test the preview with the LinkedIn Post Inspector.

## 4. Replace your photo, CV, and OG image

| What | File | Notes |
| --- | --- | --- |
| Profile photo | `public/assets/profile.webp` and `public/assets/profile.jpg` | Keep both names. If the new image has a different size, update `width` / `height` in `src/data/profile.js` (`ASSETS.photo`). A 4:5 portrait works best. |
| CV | `public/assets/pranay-chowdhury-cv.pdf` | Replace the file, keep the name. The path is configurable in `src/data/profile.js` (`ASSETS.cvPath`). If the file is missing, the button shows a message instead of downloading a broken file. |
| Social preview | `public/og-image.jpg` | 1200 x 630 px. |
| Favicon | `public/favicon.svg` | Monogram "PC". |

## 5. Update projects, screenshots and links

Everything about projects lives in `src/data/projects.js`.

1. Save a screenshot as `public/assets/projects/tax-calculator.webp` (16:9, about 1280x720, under 150 KB).
2. In the project entry set:

   ```js
   image: '/assets/projects/tax-calculator.webp',
   live: 'https://your-live-demo-url',
   github: 'https://github.com/your-username/your-repo',
   tags: ['HTML', 'CSS', 'JavaScript'],   // only technologies you can confirm
   ```

3. Empty `live` / `github` fields show as "coming soon" buttons, and empty `tags` shows "Tech stack to be added". Nothing is invented.
4. To add another website to the gallery, add an object to `GALLERY_PROJECTS` (copy an existing entry).

Other content (about text, experience, skills, achievements, workflow steps, contact details) is in `src/data/profile.js`.
To show a GitHub icon in the footer, fill in `PROFILE.github`.

## 6. Put the code on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
# Create an empty repo on github.com first (no README), then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 7. Deploy on Vercel

1. Go to <https://vercel.com>, sign in with GitHub, click **Add New > Project** and import the repository.
2. Vercel detects **Vite** automatically. Build command `npm run build`, output directory `dist`.
3. Under **Environment Variables** add `VITE_FORMSPREE_FORM_ID` and `VITE_SITE_URL`.
4. Click **Deploy**. Every push to `main` redeploys automatically.
5. After the first deploy, copy the real URL into `VITE_SITE_URL` and redeploy so SEO tags use it.

## 8. Pre-launch checklist

- [ ] Every nav link scrolls to its section (desktop and mobile menu)
- [ ] CV button downloads the real PDF (try it in the Hero and Contact sections)
- [ ] Contact form: empty submit shows errors, bad email is rejected, a real message arrives in your inbox
- [ ] WhatsApp, LinkedIn and email links open correctly
- [ ] Project cards show your real screenshots and links (or the placeholders you are happy with)
- [ ] Light and dark mode both look right
- [ ] Check on a real phone: no horizontal scrolling
- [ ] Run Lighthouse in Chrome DevTools (Performance, Accessibility, SEO)

## Project structure

```
public/            static files: favicon, og-image, assets/ (photo, CV)
src/
  components/      Hero, About, Experience, Skills, Projects, Contact, ...
  data/            profile.js and projects.js (all editable content)
  hooks/           useTheme, useActiveSection
  lib/             validation + icon map
  index.css        theme tokens (light/dark) and Tailwind layers
```

## Content notes

- Experience, student count and project descriptions come from your brief and CV. Nothing else was added.
- Technologies from your CV projects (Tailwind, Firebase, Express, MongoDB) are shown under **Project Exposure**, not as professional expertise.
- No project links or screenshots exist yet because none were provided. The Tax Calculator and JLPT Calculator also have no tech stack listed, since it was not confirmed.
