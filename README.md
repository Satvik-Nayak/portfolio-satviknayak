# Satvik Nayak — Personal Portfolio & SN Tech Solutions Showcase

Production-ready portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, **React Hook Form**, **Zod**, and **Resend** email integration.

## Folder Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts       # Zod-validated contact + quote endpoint (Resend)
│   │   └── github/route.ts        # Cached public GitHub repos & events API
│   ├── blog/page.tsx              # Engineering & entrepreneurship notes
│   ├── projects/[slug]/page.tsx   # Project case studies (including FlexiFit)
│   ├── resume/page.tsx            # Standalone ATS-friendly resume view
│   ├── globals.css                # Tailwind + glassmorphism + print styles
│   ├── icon.svg                   # SN monogram favicon
│   ├── layout.tsx                 # SEO metadata + Person/Organization JSON-LD
│   ├── not-found.tsx              # Custom 404 page
│   ├── opengraph-image.tsx        # Dynamic Open Graph social preview
│   ├── page.tsx                   # Main landing page
│   ├── robots.ts                  # Robots.txt route
│   └── sitemap.ts                 # Dynamic XML sitemap
├── components/
│   ├── layout/                    # Navbar & Footer
│   ├── sections/                  # Hero, About, Skills, Education, Experience, Projects, Company/Services, Resume, GitHub, Contact
│   └── ui/                        # ThemeProvider, Badge, SectionHeading, Preloader, ScrollProgress, ParticleField, CursorGlow
├── config/                        # Centralized editable content files
│   ├── blog.ts
│   ├── experience.ts
│   ├── projects.ts
│   ├── services.ts
│   ├── site.ts
│   └── skills.ts
└── lib/
    ├── github.ts                  # GitHub REST API client with caching & fallback
    └── utils.ts
```

## Local Setup & Execution

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g., `https://satviknayak.dev`)
   - `RESEND_API_KEY`: Optional Resend API key for server-side contact form email delivery
   - `GITHUB_TOKEN`: Optional read-only GitHub token to raise public API rate limits
3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
4. **Typecheck & Production Build**:
   ```bash
   npm run typecheck
   npm run build
   npm start
   ```

## Updating Personal Information, Placeholders & Assets

- **Profile Photo**: Place your headshot inside `public/images/` and update `siteConfig.profileImagePath` in `src/config/site.ts`.
- **Resume PDF**: Edit `src/config/resume.ts` (or the ATS resume in the owner CMS). The GitHub Pages workflow renders the Classic and Modern PDFs directly from the exported resume page, verifies each is one A4 page with selectable text, and publishes versioned download URLs. The old PDF URLs remain available as aliases to the current default template. The supplied approved Classic PDF is published unchanged while its matching resume configuration is current; later resume edits automatically regenerate both templates. The legacy `siteConfig.resumePdfPath` upload is no longer used by the resume download buttons. Outside the Pages build, use the browser Save as PDF / Print action.
- **Edutainer Internship & Workshops**: Update experience and workshop details in `src/config/experience.ts`.
- **Project GitHub / Demo Links & Screenshots**: Update `githubUrl`, `liveDemoUrl`, and `thumbnailPath` in `src/config/projects.ts`.
- **SN Tech Solutions Logo & Services**: Update `src/config/services.ts` and `public/images/sntech-logo-placeholder.svg`.

## GitHub Pages

The Pages workflow exports the project on pushes to `main` and publishes it to the [live portfolio](https://satvik-nayak.github.io/portfolio-satviknayak/). The static build opens email drafts for contact and quote requests, and fetches public GitHub activity from the browser.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and builds the production bundle.

## Custom Domain Configuration

1. Open **Vercel Dashboard → Project Settings → Domains**.
2. Add your custom domain (e.g., `satviknayak.dev` or `www.satviknayak.dev`).
3. Update DNS records at your domain registrar (`A` record `@ → 76.76.21.21` and `CNAME` `www → cname.vercel-dns.com`, or follow the exact records shown in Vercel).
4. Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your canonical domain and redeploy so `sitemap.xml`, `robots.txt`, and Open Graph tags point to your live domain.
