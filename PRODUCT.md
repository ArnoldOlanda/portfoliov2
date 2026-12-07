# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitors are recruiters and hiring teams at companies evaluating a candidate for an employment role. They arrive from a CV, a job application or a link, scan quickly, and decide whether to open the CV or write to the developer. Clients seeking freelance work are not a target audience at this stage.

## Product Purpose

A personal portfolio for Arnold Olanda, a Peruvian fullstack developer (Systems Engineering graduate, about 4 years of experience). It lets a recruiter understand in seconds what he builds, see real projects with their stack, and reach him. Success means a visitor opens the CV or sends an email after viewing the featured projects.

## Positioning

He builds complete products end to end on his own: NestJS APIs, Expo/React Native mobile apps and React web panels (for example Payments App and Quiz App). He applies AI inside real products (Quiz App generates quiz questions with language models, DeepSeek and MiniMax). His work covers real business systems (credit and collections management, library and stationery management, point of sale), not only tutorials.

## Operating Context

Visited mostly on desktop by recruiters, and on phones when opened from a message or an application. The CV is a Google Drive link. Projects link to GitHub repositories under ArnoldOlanda. The site is a static Astro site.

## Capabilities and Constraints

- Pages: home, about, portfolio (list plus a detail page per project), skills, contact.
- Project data lives in `src/data/projectItems.ts`; navigation in `src/data/menuItems.ts`.
- Stack: Astro 4, Tailwind 3, TypeScript, pnpm; View Transitions are in use.
- Site language is Spanish, in neutral Spanish (no Rioplatense voseo).
- Public contact data is limited to email, GitHub and LinkedIn. Phone number, age and nationality must not be shown.
- Public profiles: GitHub https://github.com/arnoldOlanda and LinkedIn https://www.linkedin.com/in/arnold-olanda.
- Open decisions: the Quiz App GitHub repository is not published yet.

## Brand Commitments

Site title "Artidev :)". Existing identity is a dark page with blue accents; no visual direction has been confirmed as binding.
