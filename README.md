# UTSC SBA Website

The public website for the University of Toronto Scarborough Sports Business Association. This guide is for members who need to run, maintain, or extend the site.

## Contents

- [Quick start](#quick-start)
- [How the site is organized](#how-the-site-is-organized)
- [Pages and routes](#pages-and-routes)
- [Shared components](#shared-components)
- [Adding and updating content](#adding-and-updating-content)
- [Images and other assets](#images-and-other-assets)
- [Styling and UI](#styling-and-ui)
- [Project configuration](#project-configuration)
- [Useful commands](#useful-commands)

## Quick start

### Requirements

- Node.js and npm
- Git

### Run locally

```bash
git clone <repository-url>
cd sba-website
npm install
npm run dev
```

Open the local URL printed by Next.js (usually `http://localhost:3000`). Stop the server with `Ctrl+C`.

Before handing off or merging a larger change, run `npm run lint` and `npm run build` to catch lint and production-build issues.

## How the site is organized

This project uses the **Next.js App Router**. Folders under `src/app` represent URL segments; a folder's `page.tsx` file makes that URL a page. The root layout provides document-level setup, while pages compose shared navigation, content, and footer.

```text
.
+-- public/                 # Images and other files served directly by URL
+-- src/
|   +-- app/                # Routes, root layout, and global CSS
|   +-- components/         # Reusable site UI
|   +-- data/               # Article and event listing data
|   +-- lib/                # Small shared utilities
+-- non_public/             # Local image source/archive files; gitignored
+-- scripts/                # Local scripts (like for image compression); gitignored
+-- package.json            # Dependencies and npm commands
+-- next.config.ts          # Next.js configuration
+-- tsconfig.json           # TypeScript configuration and aliases
+-- components.json         # shadcn/ui configuration
```

<details>
<summary>More about the main folders</summary>

| Folder            | What belongs here                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app/`        | Route pages and app-wide setup. Nested route folders map to nested URLs.                                                                                                       |
| `src/components/` | Components used by one or more pages. `ui/` contains reusable primitives; feature folders can hold specialized components.                                                     |
| `src/data/`       | Typed arrays used to populate listing pages and homepage cards.                                                                                                                |
| `src/lib/`        | Shared helpers such as `cn`, the project's class-name utility.                                                                                                                 |
| `public/`         | Public assets. A file at `public/articles/story.webp` is referenced in code as `/articles/story.webp`.                                                                         |
| `non_public/`     | Working/source copies of images, including `raw`, `new`, and `compressed` collections. This directory is ignored by Git; only assets copied into `public/` ship with the site. |
| `scripts/`        | Local scripts, currently including an image compression script. Also ignored by Git.                                                                                           |

</details>

## Pages and routes

| URL                                    | File                                                   | Purpose                                                                                    |
| -------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `/`                                    | `src/app/page.tsx`                                     | Homepage carousel and the first article and event in their data arrays.                    |
| `/about`                               | `src/app/about/page.tsx`                               | About hero and executive departments. Executive content is currently defined in this page. |
| `/articles`                            | `src/app/articles/page.tsx`                            | Article listing with sorting controls.                                                     |
| `/events`                              | `src/app/events/page.tsx`                              | Event listing with sorting controls.                                                       |
| `/articles/afc-toronto-nsl-2026`       | `src/app/articles/afc-toronto-nsl-2026/page.tsx`       | Article detail page.                                                                       |
| `/articles/fifa-wc-revenue-2026`       | `src/app/articles/fifa-wc-revenue-2026/page.tsx`       | Article detail page with a revenue table.                                                  |
| `/articles/jalen-duren-gamble-2026`    | `src/app/articles/jalen-duren-gamble-2026/page.tsx`    | Article detail page.                                                                       |
| `/articles/josh-sargent-drama`         | `src/app/articles/josh-sargent-drama/page.tsx`         | Article detail page.                                                                       |
| `/articles/kawhi-leonard-scandal-2026` | `src/app/articles/kawhi-leonard-scandal-2026/page.tsx` | Article detail page.                                                                       |
| `/articles/man-city-charges-2026`      | `src/app/articles/man-city-charges-2026/page.tsx`      | Article detail page.                                                                       |
| `/articles/mclaren-constructors-2025`  | `src/app/articles/mclaren-constructors-2025/page.tsx`  | Article detail page.                                                                       |
| `/articles/miami-tfc-2025`             | `src/app/articles/miami-tfc-2025/page.tsx`             | Article detail page.                                                                       |
| `/articles/ncaa-oua-2026`              | `src/app/articles/ncaa-oua-2026/page.tsx`              | Article detail page.                                                                       |
| `/articles/super-bowl-2026`            | `src/app/articles/super-bowl-2026/page.tsx`            | Article detail page.                                                                       |
| `/articles/tfc-mtl-comeback-2026`      | `src/app/articles/tfc-mtl-comeback-2026/page.tsx`      | Article detail page.                                                                       |
| `/articles/tottenham-crisis-2026`      | `src/app/articles/tottenham-crisis-2026/page.tsx`      | Article detail page.                                                                       |
| `/articles/valkyries-wnba-finals-2026` | `src/app/articles/valkyries-wnba-finals-2026/page.tsx` | Article detail page.                                                                       |
| `/articles/wc-qualification-2026`      | `src/app/articles/wc-qualification-2026/page.tsx`      | Article detail page.                                                                       |
| `/events/networking-recap-2026`        | `src/app/events/networking-recap-2026/page.tsx`        | Event recap detail page.                                                                   |
| Not found                              | `src/app/not-found.tsx`                                | Custom 404 page.                                                                           |

Article and event detail routes are individual page files rather than generated from a dynamic `[slug]` route. When adding a story, create its detail page folder and also add listing data; see [Adding and updating content](#adding-and-updating-content).

## Shared components

<details>
<summary>Site-wide and page components</summary>

| Component                  | Responsibility                                                           |
| -------------------------- | ------------------------------------------------------------------------ |
| `Navbar.tsx`               | Site logo, navigation links, mobile menu, and theme control.             |
| `Footer.tsx`               | Site footer, logo, and social links.                                     |
| `ThemeToggle.tsx`          | Light/dark mode toggle; stores the preference in browser `localStorage`. |
| `WideCarousel.tsx`         | Large image carousel used on the homepage.                               |
| `AboutHero.tsx`            | Intro section and team image for the About page.                         |
| `ExecutiveDepartments.tsx` | Expandable department groups; renders executive cards.                   |
| `ExecutiveCard.tsx`        | One executive's photo, role, bio, and optional LinkedIn link.            |
| `ArticleEventCard.tsx`     | Reusable card for an article or event in a listing.                      |
| `ArticleSortDropdown.tsx`  | Sort selector used by article and event listings.                        |
| `ArticleHero.tsx`          | Title, author, date, image, and caption for a story page.                |
| `ArticleP.tsx`             | Consistently styled story paragraph.                                     |
| `ArticleUL.tsx`            | Consistently styled story list.                                          |
| `ArticleCarousel.tsx`      | Image carousel used within story content.                                |
| `Divider.tsx`              | Shared horizontal divider.                                               |

</details>

<details>
<summary>UI primitives and feature-specific components</summary>

| Path                                                   | Responsibility                                                        |
| ------------------------------------------------------ | --------------------------------------------------------------------- |
| `src/components/ui/button.tsx`                         | Button primitive with variants and sizes.                             |
| `src/components/ui/card.tsx`                           | Card building blocks.                                                 |
| `src/components/ui/carousel.tsx`                       | Embla-based carousel primitive.                                       |
| `src/components/fifa-wc-revenue-2026/RevenueTable.tsx` | Revenue breakdown table used by that article.                         |
| `src/components/examples/homepage_carousel.tsx`        | Carousel example/pattern; the homepage currently uses `WideCarousel`. |

</details>

Most components are server-rendered by default. Components that use React state, effects, or browser APIs are marked with `"use client"` at the top of the file; preserve that directive when those features are needed.

## Adding and updating content

### Add an article

Article content has two parts: the detail page and the listing record.

1. Add the hero image to `public/articles/` and use a clear, lowercase, hyphenated filename.
2. Create `src/app/articles/<slug>/page.tsx`. Use existing article pages as templates. Include page metadata, `Navbar`, `ArticleHero`, story content, and `Footer`.
3. Add an object to `articles` in `src/data/articles.ts` with all fields below.
4. Keep the `link` identical to the route and the image path identical to the file's public URL.
5. Put the newest article first. The homepage currently treats `articles[0]` as the latest story. The listing sort uses `publishedAt`.

```ts
{
  title: "Story title",
  image: "/articles/story-image.webp",
  description: "Short card summary",
  author: "Author name",
  date: "Month YYYY",
  publishedAt: "YYYY-MM-DD",
  link: "/articles/story-slug",
}
```

The current `Article` type allows `description` to be omitted. `publishedAt` should be a valid ISO date (`YYYY-MM-DD`) because the sort menu parses it as a date.

### Add an event

Use the same process, with an image under `public/<EVENT_NAME>/`, a detail page under `src/app/events/<slug>/page.tsx`, and an entry in `src/data/events.ts`. The `Event` fields mirror the article fields. Put the newest event first because the homepage uses `events[0]`.

### Update the executive team

Edit the `departments` array in `src/app/about/page.tsx`. Each department has a `name`, a team `image`, and an `executives` array. Each executive has a `name`, `position`, `image`, and `bio`; `linkedin` is optional. Add photos under `public/execs/individual/` or `public/execs/team/`, then reference them with root-relative paths such as `/execs/individual/name_head.webp`.

### Update the homepage carousel

Edit the `images`, `alts`, and `captions` arrays passed to `WideCarousel` in `src/app/page.tsx`. Keep the arrays the same length and give each image matching descriptive alt text and caption.

## Images and other assets

Files in `public/` are directly available from the site root and should be referenced without the `public` prefix. For example, `public/sba_logo.webp` becomes `/sba_logo.webp`.

Current public asset groups:

- `public/articles/` — article cover images.
- `public/execs/individual/` — executive portraits.
- `public/execs/team/` — department and full-team photos.
- `public/2025_networking/` and `public/2026_networking/` — event photography and thumbnails.
- `public/sba_logo.webp` and `public/sba_logo_background.webp` — SBA branding.

`non_public/` contains working/source copies, and `.gitignore` excludes it along with `scripts/`. Do not assume those files are available in a fresh checkout or deployment. Keep assets required by the live site in `public/` and commit them.

## Styling and UI

- Global styles and Tailwind CSS 4 imports live in `src/app/globals.css`.
- Pages and components mostly use Tailwind utility classes. Reuse existing layout and colour patterns when extending the site.
- `components.json` configures shadcn component conventions and aliases. UI primitives are in `src/components/ui/`.
- The `@/` import alias points to `src/` (configured in `tsconfig.json`). For example, `@/components/Navbar` resolves to `src/components/Navbar.tsx`.
- Shared page chrome (`Navbar` and `Footer`) is currently included directly in each page component.

## Project configuration

| File                                 | Purpose                                                                                                    |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `package.json` / `package-lock.json` | Dependencies and npm scripts / locked dependency versions.                                                 |
| `next.config.ts`                     | Next.js configuration.                                                                                     |
| `tsconfig.json`                      | TypeScript options and `@/*` path alias.                                                                   |
| `eslint.config.mjs`                  | ESLint configuration.                                                                                      |
| `postcss.config.mjs`                 | PostCSS and Tailwind integration.                                                                          |
| `components.json`                    | shadcn/ui configuration.                                                                                   |
| `.gitignore`                         | Excludes generated output, local dependencies, environment files, and local-only asset/script directories. |

There are no environment variables required by the current source configuration. Keep secrets out of source control if future integrations add them.

## Useful commands

| Command         | What it does                                                    |
| --------------- | --------------------------------------------------------------- |
| `npm install`   | Installs the locked dependencies.                               |
| `npm run dev`   | Starts the local development server.                            |
| `npm run lint`  | Runs ESLint.                                                    |
| `npm run build` | Creates a production build.                                     |
| `npm run start` | Serves the production build locally; run `npm run build` first. |
