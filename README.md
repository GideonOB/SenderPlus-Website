# SenderPlus-Website

Public company website for **Sender+**, a Ghanaian technology-enabled package delivery company.

> Bridging Ghana One Package at a Time.

## Project scope

This repository is for the **public marketing website only**.

The existing Sender+ standalone application is maintained separately and is not recreated here.

The website will explain the company, its intra-regional delivery model, its student and business offerings, coverage, and support information, while routing users into the existing app for actions such as sending and tracking packages.

## Product positioning

Sender+ is positioned as an **intra-regional package delivery company**.

Customer-facing proposition:

> Send anywhere in your region.

Priority audiences:

- Students
- Businesses / merchants / online sellers

Everyday individual senders are also part of the market.

## Planned V1 routes

- `/` — Homepage
- `/students` — Sender+ for Students
- `/business` — Sender+ for Business
- `/coverage` — Coverage
- `/about` — About Sender+
- `/help` — Help and Contact
- `/send` — Legacy redirect to the Sender+ app's `/submit` route
- `/track` — Legacy redirect to the Sender+ app's `/track` route

## Intended stack

The public website should be scaffolded with:

- Next.js
- App Router
- TypeScript
- Tailwind CSS

The application uses Next.js App Router, TypeScript, and Tailwind CSS. Source files live in `src/`, with route files under `src/app` and reusable layout, navigation, section, and UI primitives under `src/components`.

## Repository guidance

Before changing UI or architecture, read:

- `AGENTS.md`
- `WEBSITE_SPEC.md`
- `BRAND_GUIDE.md`

These files define the product scope, positioning, content rules, architecture boundary, and visual direction.

## Environment variables

Use `.env.local` for local values.

Expected initial variable:

```env
NEXT_PUBLIC_APP_URL=https://senderplus.netlify.app
```

Do not commit `.env.local` or other secret-bearing environment files.

See `.env.example` for the committed template.

Configure this public variable manually in the marketing website's Netlify environment settings before building and deploying. All Send and Track actions use `getAppUrl()` from `src/lib/app-links.ts` to open the standalone app's `/submit` and `/track` routes directly in the same tab. Existing website `/send` and `/track` URLs immediately redirect to those app routes using Next.js server redirects, without an intermediary page. Both app routes require authentication, which the standalone app handles.

`NEXT_PUBLIC_APP_URL` is required and must be an absolute HTTP(S) base URL without a query string or fragment. Missing, blank, or invalid values cause a clear configuration error during development or build instead of rendering broken links or redirecting to an invalid destination. Whitespace and a trailing slash are trimmed centrally. To move the app to another domain, update this variable and rebuild the marketing website.

## Existing app boundary

Do not build the following in this repository:

- authentication
- customer accounts
- delivery database
- driver application
- operations dashboard
- package management backend
- payments backend
- tracking backend

Send and Track experiences on the public website should hand off to the existing application until a future explicit integration task is approved.

## Brand

Primary colors:

- Sender Blue / Teal — `#77C4E0`
- Sender Deep Red — `#B22222`

The design should feel premium, modern, Ghanaian, trustworthy, and technology-enabled.

See `BRAND_GUIDE.md` for the full visual direction.

## Assets

Binary assets are intentionally uploaded separately after the text-only Codex draft PR is created. Use this structure:

```text
public/
  brand/
  images/
```

Recommended initial paths:

```text
public/brand/senderplus-logo.png
public/brand/hero-package.jpg
```

## Development

Development workflow:

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Content integrity

Do not invent operational claims such as:

- active service regions
- delivery times
- prices
- customer statistics
- testimonials
- university partnerships
- phone numbers
- email addresses
- guarantees

Use centrally managed configuration for operational information that may change over time.

## Current status

The Next.js foundation, global shell, design tokens, shared UI primitives, and V1 route placeholders are established. Full page design and content remain intentionally out of scope for this scaffold.

## Pre-launch registration

The homepage has three sections. The hero opens a native dialog manually. Coverage collects demand inline at `/coverage#demand`. Both use `LaunchForm` and the `registerInterest` adapter in `src/lib/launch.ts`. Replace that adapter for a future backend integration. Keep the form definition in `public/__forms.html` synchronized with all fields and increment the consent version if wording changes.

The automatic prompt is enabled by default. Set `NEXT_PUBLIC_LAUNCH_AUTO=false` and rebuild to disable it while keeping manual access. Adjust routes, delay (9 seconds) and dismissal duration (30 days) in `src/lib/launch.ts`. The timer restarts on eligible route changes and skips hidden tabs, open menus or dialogs, active forms and direct demand links. Session storage records display. Local storage records dismissal time and successful registration. Clearing browser data resets those preferences. With blocked storage, suppression lasts only while the root layout stays mounted.

Only current-page utm_source, utm_medium and utm_campaign parameters are submitted when present. Keep campaign values free of personal data. No contact fields are saved to browser storage.

### Netlify release check

1. In the marketing site's Forms settings, enable form detection and redeploy. Verify that both senderplus-help and senderplus-launch-interest appear under Forms. Preserve NEXT_PUBLIC_APP_URL.
2. Use consented test details in a fresh browser profile for each source. Verify a URL-encoded POST to /__forms.html and a stored submission in Netlify for each. Check source, page-path, consent, consent-version and campaign values. Check spam if missing. Confirm Help still stores separately.
3. Restrict dashboard access to the team handling leads. Configure notifications if desired. Review and remove test records.

Local Next.js does not store Netlify submissions. Use a Netlify deployment for end-to-end verification. For local checks run npm run lint, npx tsc --noEmit and npm run build with the app URL configured.

### Ghana landscape

Prompt 6 is the final planned release of this brand asset. Use `background-color: #172329` on the entire surrounding section. The existing `.ghana-studio` section sets this color and the `.ghana-film::after` overlay blends the outer 3% into the same shade to absorb small video decoding differences. Keep that overlay inside the square wrapper, away from the controls. Retain the full scene without a card, border, radius or crop. The same classes can be reused in a future hero. The current placement remains under the nationwide vision.

The nationwide vision section on `/coverage#ghana-landscape` uses `src/components/sections/ghana-landscape.tsx`. The component plays a 20-second introduction once per mount and preloads a separate 20-second connected loop after playback starts. The final intro frame stays visible until the loop starts. Pausing and scrolling away preserve the current phase. The animation pauses in a hidden tab. Reduced motion starts with the connected poster and allows manual playback. Both videos are silent.

Copy the SenderPlus-Animations showcase files to `public/maps/`. Map `intro.{webm,mp4}` to `connected-ghana-intro.{webm,mp4}`, `loop.{webm,mp4}` to `connected-ghana.{webm,mp4}`, `opening.webp` to `connected-ghana-opening.webp` and `poster.webp` to `connected-ghana.webp`. Keep all six files in sync. Use the silent 864 × 864 BT.709 4:2:0 versions at 24 fps. Serve WebM first, MP4 as fallback, with the correct MIME types and byte range support. Keep the archival master out of the web bundle. Validate both formats and posters after any CDN transcoding.

The speaker button assigns the audio source on first activation. Playback fades to 25% over 850 ms. Muting fades out over 320 ms and pauses in place. Resume continues from there, and replay starts at zero after natural completion. Hiding the page pauses playback. Leaving the route releases the audio. The video loop never seeks or restarts the anthem.

The website reuses `public/audio/ghana-national-anthem.mp3` (*God Bless Our Homeland Ghana*, instrumental). [Open Assets Hub](https://github.com/open-assets-hub/national-anthems) lists the U.S. Navy Band recording from Wikimedia Commons and describes it as a public-domain U.S. government work. This is the upstream attribution, not an independent rights determination. The [original MP3 URL](https://raw.githubusercontent.com/open-assets-hub/national-anthems/main/anthems/gh/anthem.mp3) is for provenance only. Playback is local.

For a release check, open the coverage page at desktop and phone sizes. Confirm no MP3 request before pressing the speaker. Use Enter and Space to play, mute and resume. Let the anthem finish across the introduction and the connected loop, replay it, then leave the page and listen for silence. Repeat with reduced motion and with the audio URL blocked. Verify that motion can still be controlled independently.
