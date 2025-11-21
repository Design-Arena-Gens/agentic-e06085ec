# Lumen · Launch Operating System

Lumen is a marketing site for a fictional product launch platform that helps high-performing teams orchestrate every phase of their go-to-market motion. The site is built with Next.js 16, the App Router, and modern responsive styling that targets deployment on Vercel.

## 🚀 Getting Started

Install dependencies and start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` – start the local dev server with React Fast Refresh
- `npm run lint` – run ESLint with the Next.js config
- `npm run build` – create an optimized production build
- `npm start` – serve the production build locally

## 🧩 Architecture

- `src/app/page.tsx` – server component with sectioned landing page content
- `src/app/page.module.css` – gradient-driven visual system and responsive layout styles
- `src/app/layout.tsx` – metadata definition and global font setup
- `src/app/globals.css` – base resets and document-wide styling

## ✨ Feature Highlights

- Hero section with animated statistics and glassmorphism launch preview
- Feature, workflow, testimonial, pricing, and FAQ sections
- Responsive CTA panel with form inputs and gradient treatments
- Accessible markup using semantic HTML, `<details>` for FAQs, and focusable controls

## ☁️ Deployment

Deploy straight to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e06085ec
```

After a short propagation delay, verify at `https://agentic-e06085ec.vercel.app`.
