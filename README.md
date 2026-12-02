# 6:32 Solutions

An independent software studio site built with Next.js App Router and TypeScript. Tailwind and the global design tokens define the interface. GSAP and Lenis handle scroll orchestration, Motion handles local transitions, and React Three Fiber renders the interactive brand sculpture.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck` to check TypeScript and `npm run build` to export the production site to `out/`. On Vercel, use the Next.js framework preset. A static host can serve `out/` directly.

## Standalone prototype

Open [prototype.html](prototype.html) directly in a modern browser. Styles, fonts, portraits, and JavaScript are embedded. The prototype generates and downloads briefs locally. Run `npm run build:prototype` to regenerate it after source changes.

## Inquiry delivery

The hosted wizard uses the EmailJS service/template and public key inherited from the previous site. To override them at build time, set the variables in [.env.example](.env.example). Keep the EmailJS template mapped to `from_name`, `from_email`, `reply_to`, `project_type`, and `message`. If the provider restricts allowed origins, add the production hostname there. Delivery statuses come from the provider response. Brief download works independently.

## Content and interaction

Company services, team portfolios and technology categories are in `lib/company.ts`. The lab and showcase use explicitly simulated data. Their models live in `lib/lab.ts`. Press Ctrl/⌘+K to search for sections or type `632` to open the developer console. The hero uses a static illustration on smaller screens, with reduced motion, or when WebGL is unavailable.
