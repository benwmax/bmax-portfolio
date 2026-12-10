# Portfolio Rebuild — Build Plan
*Living document. Update phase status and open items as the project progresses.*
*See decisions.md for the reasoning behind choices made here.*

---

## Project Overview

A ground-up portfolio rebuild for Ben Maxwell, targeting UX Principal and
Design Director roles. Built with React + Vite, Tailwind, ShadCN, and
Storybook 8. Hosted on Vercel via GitHub. The rebuild process itself is the
lead case study — documenting it as it happens is as important as building it.

**Live domain:** viewbens.work (existing site stays live until Phase 6)
**Repo:** bmax-portfolio (public from day one)
**Vercel:** Preview on vercel.app subdomain until launch cutover

---

## Case Study Order

**Strategic order** (unchanged):

1. Portfolio Rebuild with Claude ← lead case study
2. Upfluent
3. Sagent
4. USAA
5. Sabre

**Currently displayed** (2026-07-29): `01` Portfolio Rebuild, `02` Upfluent, `03` USAA,
`04` Sabre. Sagent is unlisted — its route is removed and `/work/sagent` 404s — because its
content is still a placeholder pending 1C. It reclaims `03` when it ships, pushing USAA and
Sabre back down. The compaction is a display decision, not a reordering one.
See decisions.md 2026-07-29.

*Do not reorder without a documented reason in decisions.md.*

---

## Phase Status

| Phase | Name | Status | Blocked By |
|-------|------|--------|------------|
| 0 | Setup | Complete (2026-06-20) | — |
| 1 | Strategy and Content | Complete — 1C (Sagent) shipped 2026-10-29 | — |
| 2 | Visual Identity | Complete (2026-06-17) | — |
| 3 | Storybook Foundation | Complete (2026-07-16) | — |
| 4 | Site Assembly | Complete (2026-10-08) — OG images shipped as generated placeholders | — |
| 5 | QA and Pre-Launch | In progress — Lighthouse/cross-browser/a11y/links/console/typography/dark-mode all complete; real-device testing skipped by Ben for launch (2026-10-09); image checks done 2026-11-01 | — |
| 6 | Launch | Live 2026-10-26 — viewbens.work cut over and verified; sitemap submission (Ben) and launch journal entry remain | — |
| — | Side project: Ready About | Built 2026-12-07 on branch `claude/ready-about-page` (Vercel preview); awaiting Ben's review and the hero loop | Ben (review), reel thread (hero loop) |
| 7 | Meta Case Study | In progress — written 2026-07-29; hidden 2026-10-08; rewritten around the chat-first pivot and re-listed 2026-11-01; screenshots and before/after remain | — |

---

## Phase 0 — Setup
*In progress — one item remaining: visual style references (confirmed
still pending, 2026-06-15 — now the critical-path blocker)*

- [x] Add CLAUDE.md to Claude Project files
- [x] Add key-insights.md to Claude Project files
- [x] Screenshot key moments from initial analysis conversation
- [x] Create GitHub repo: bmax-portfolio (public)
- [x] Add CLAUDE.md to repo root
- [x] Create /docs/case-study/ directory with:
  - [x] key-insights.md
  - [x] decisions.md
  - [x] process-journal.md (write first entry)
  - [x] ai-prompts.md
- [x] Connect bmax-portfolio to Vercel (use vercel.app subdomain — do NOT
      re-point viewbens.work yet)
- [x] Fix Upfluent 401 on existing site
- [x] Fix resume date conflicts on existing site
- [x] Make Market Rebellion final disposition decision
- [x] Provide visual style references — provided (2026-06-17); unblocked Phase 2,
      which is now complete.
- [x] Finalize positioning statement wording

---

## Phase 1 — Strategy and Content
*Sagent runs as a parallel workstream — do not wait until others are done*

### 1A. Positioning
- [x] Write final positioning statement
- [x] Write expanded thesis (2-3 sentences for homepage)
- [x] Log in decisions.md when finalized

### 1B. Rewrite existing case studies
*Long form first. No layout decisions until content is written.*

Each case study follows this structure:
1. Problem (not project description)
2. Role clarity — explicit ownership statement
3. User context — who they are and why they're hard to design for
4. Process — methods used, with labeled artifacts
5. The key decision and why
6. What was hard or failed
7. Outcomes
8. What you'd do differently

- [x] Upfluent — rewritten (2026-06-15, per Ben)
- [x] USAA — rewritten (2026-06-15, per Ben; docs/case-studies/usaa.md).
      Note: Question 7 (what outlasted the project beyond metrics) was
      logged as open in CLAUDE.md as of 2026-06-09 — worth a quick check
      that this rewrite addressed it before treating it as fully final.
- [x] Sabre — drafted, rewritten, and approved (docs/case-studies/sabre.md)
      (2026-06-09)

### 1C. Sagent — build from scratch (parallel)
*Complete 2026-10-29: shipped as a full, text-only page (NDA). Previously blocking the case study's return to the site. As of 2026-07-29 Sagent is unlisted (route
removed, card removed, sitemap entry removed) rather than shipping holding copy —
`src/content/sagent.ts` is intact, so re-listing is one import + one route + one card once
this section is done. See decisions.md 2026-07-29.*
- [x] Brain dump: problem, what you owned, what changed, what was hard
- [x] Identify what artifacts exist (screens, photos, diagrams, data)
- [x] Write problem statement
- [x] Write role clarity statement (co-lead story, unexpected leadership
      departure, junior designer mentorship, strategic planning)
- [x] Write full case study draft
- [x] Log artifact gaps — none to fill: the work is under NDA, so the page is text-only (2026-10-29)

### 1D. Meta case study outline
*Superseded 2026-07-29 — the full case study was written ahead of Phase 7 rather than
outlined first, since the material in process-journal.md and key-insights.md was already
richer than an outline. See Phase 7 for what remains.*
- [x] Write section outline (2026-07-29 — went straight to full draft)
- [x] Identify screenshots and artifacts needed from the build process (2026-07-29 — three
      captioned figure slots declared in `portfolio-rebuild.ts`, awaiting Ben's screenshots)
- [ ] Set up screenshot habit during Phases 3-5

### 1E. Image audit — all case studies
Per case study, document:
- What exists and is usable as-is
- What needs annotation or recreation
- What is missing entirely and needs to be made

(2026-11-01 — Ben supplied 37 images and 2 prototype videos for Upfluent, USAA, and Sabre.
All are in `public/case/<study>/` and catalogued in `src/content/work-images.ts`. Sagent stays
text-only (NDA). Portfolio Rebuild's three figure slots are still empty.)

---

## Phase 2 — Visual Identity
*Complete (2026-06-17)*

- [x] Review style references (2026-06-17)
- [x] Define color palette (2026-06-17)
- [x] Define type scale (2026-06-17)
- [x] Define spacing scale (2026-06-17)
- [x] Define border radius, shadow, motion tokens (2026-06-17)
- [x] Document all tokens in reference sheet before writing any code (2026-06-17)
- [x] Log key identity decisions in decisions.md (2026-06-17)

### 2A. Futuristic theme (post-completion addition, 2026-07-17)
*Second user-selectable theme, added after Phase 2 shipped. See decisions.md
2026-07-17 for full reasoning and palette.*

- [x] Research clean, light sci-fi UI references (2026-07-17)
- [x] Define `[data-theme='futuristic']` token override block in tokens.css —
      azure/gold palette, Space Grotesk display type, fine line-grid texture (2026-07-17)
- [x] Fix light-theme contrast: primary buttons (Button + ChatInput ASK) moved
      to a solid azure fill; darkened green-bright/green-light so cursor dots,
      hover text, and the Tag "green" variant clear 4.5:1 / 3:1 (2026-07-17)
- [x] Build `useTheme` hook + `ThemeToggle` component; wired into NavBar top
      right on every page, default Retro, persisted to localStorage, applied
      pre-paint via an inline script in index.html (2026-07-17)
- [x] Restyle every component and page for the futuristic theme — token-driven,
      plus scoped CSS for the handful of effects that aren't colors (cursor
      blink → soft pulse or static dot, block caret → insertion bar) (2026-07-17)
- [x] Add one "Futuristic" story per component and per page-level story in
      Storybook, named explicitly rather than tied to the Storybook theme
      switcher (2026-07-17)
- [x] Verify: production build, Storybook build, and full-page screenshots of
      both themes across Home/Case Study/About/Contact/404 at desktop and
      390px mobile (2026-07-17)

#### 2A.1 — Futuristic V2 push (2026-07-17)
*Second pass to make the theme read as cleaner/more overtly sci-fi, changing
component/element treatments (not just tokens). Enhanced Storybook stories
labeled "Futuristic V2". See decisions.md 2026-07-17 (second entry).*

- [x] Drop the futuristic grid background to ~5% opacity (`--color-bg-dot` →
      `rgba(23,34,44,0.05)`, cells 28→32px) (2026-07-17)
- [x] Sharpen futuristic geometry theme-wide (radii → 0–2px; pill radius kept
      for the toggle/status pills) (2026-07-17)
- [x] Add crisp azure hairline HUD accents: NavBar underline gradient, 2px
      azure top rail on cards/chat panels/404 shell/contact channels, docked-rail
      accent edge, inset azure edge on the active chat field, leading azure ticks
      on section/work kickers (2026-07-17)
- [x] Solid HUD chips: azure index/channel numbers with chamfered corner; squared
      status badge with a solid azure marker square (2026-07-17)
- [x] Add `data-variant` hook to Button for per-variant theme refinement; focus
      rings kept on the utility layer so theme CSS never clips them (2026-07-17)
- [x] Relabel every Futuristic Storybook story to "Futuristic V2" (18 stories);
      verify site build + Storybook build + re-screenshot both themes (2026-07-17)

---

## Phase 3 — Storybook Foundation
*Most of this phase depends on Phase 2 tokens. Basic tooling setup (3A,
first item) has started independently — see note.*

### 3A. Repo and tooling setup
- [x] Vite + React + TypeScript — scaffolded and confirmed building
      locally; Vercel deploy confirmed working (per CLAUDE.md, 2026-06-14).
      Note: this happened ahead of Phase 2/tokens, which is fine for bare
      scaffolding — the remaining 3A items below genuinely need tokens or
      a defined visual direction first.
- [x] Tailwind CSS with custom theme (tokens from Phase 2)
- [x] ShadCN initialization
- [x] Storybook 8 initialization
- [x] ESLint, Prettier, path aliases — all complete (2026-06-20): ESLint (`eslint.config.js`), Prettier (`.prettierrc` + prettier-plugin-tailwindcss), path alias `@/` → `src/` in tsconfig and vite.config
- [x] README written (public repo — make it intentional) (2026-06-20): replaced Vite boilerplate with project-specific README covering purpose, tech stack, project structure, local setup, design system, and build documentation

### 3B. Layer 1 — Token system
- [x] CSS custom properties in /src/tokens/
- [x] Tailwind config extending default scale with custom tokens
- [x] Storybook Foundations section:
  - [x] Color table (legible to non-developers)
  - [x] Typography table
  - [x] Spacing table
  - [x] Motion table

### 3C. Layer 2 — Primitive components
Each component requires: Default story + all meaningful state stories.
Story descriptions explain design decisions, not just props.
- [x] Button (primary, secondary, ghost, destructive + all states) (2026-06-17)
- [x] Input / Textarea (Input component with multiline prop covers Textarea; full stories) (2026-06-19)
- ~~Select~~ — removed from scope 2026-06-20 (not needed for current page set)
- [x] Badge, Tag (2026-06-17)
- ~~Icon wrapper, Link, Avatar~~ — removed from scope 2026-06-20 (not needed for current page set)

### 3D. Layer 3 — Layout components
- ~~Container, Section, Grid, Divider~~ — removed from scope 2026-06-20 (not needed for current page set; layout handled by page-level CSS)

### 3E. Layer 4 — Portfolio-specific components
- [x] CaseStudyCard (homepage thumbnail) (2026-06-17)
- [x] CaseStudyHero (hero header: number, date range, title, subtitle, meta grid) (2026-06-19)
- [x] StatBlock (outcome stat cell with value, label, optional body; StatGrid wrapper) (2026-06-19)
- [x] ProcessStep (numbered process card with phase, title, body, artifact tag; ProcessSteps wrapper) (2026-06-19)
- [x] ImageCaption (terminal-chrome image frame with tab label, dot-grid placeholder, caption) (2026-06-19)
- [x] RoleCallout (role ownership row with fixed label column; RoleCallouts wrapper) (2026-06-19)
- ~~QuoteBlock, TimelineEntry~~ — removed from scope 2026-06-20 (not needed for current page set)
- [x] NavBar shell — desktop only (2026-06-17)
- ~~MobileMenu~~ — removed from scope 2026-06-20; three nav links fit at 390px without collapsing
- [x] ChatInput (2026-06-17)
- [x] StatusIndicator (2026-06-17)
- [x] Contact page component (email + LinkedIn channels, receipt strip, copy actions) (2026-06-19)

### 3F. Layer 5 — Page templates
- [x] Home (Homepage.stories.tsx — split hero, work grid, docked rail, mobile viewport) (2026-06-19)
- [x] Case Study (CaseStudyPage.tsx — sidebar TOC, scroll progress, 8 sections, artifact inset, outcome grid, docked chat) (2026-06-19)
- [x] About (AboutPage.tsx — intro, approach, leadership, career arc incl. Market Rebellion, what I'm looking for; footer) (2026-06-20); career arc extended to include Aperia Solutions, PeopleAnswers, and AT&T (early roles, 2014–15) (2026-06-20)
- [x] Resume (ResumePage.tsx — designed header, 9-role experience list with outcome bullets, 4-column skills grid; date-column width fixed from 80px → 140px to prevent overflow on longer date strings) (2026-06-20)
- [x] 404 (NotFoundPage.tsx — terminal-themed shell error, link back home) (2026-06-20)
Each documented as a full-page Storybook story.

### 3G. Storybook deployment
- [x] Deploy to separate Vercel project (2026-07-16) — bmax-portfolio-storybook;
      required fixing the Build Command override (Vercel was silently running the
      main app's `npm run build` instead of `npm run build-storybook`)
- [x] Configure subdomain (2026-07-16) — system.viewbens.work live, verified 200 OK over HTTPS
- [x] Verify public accessibility (2026-07-16) — 200 OK, deployment protection disabled
      (intentionally, unlike the main site — Storybook is meant to be public per CLAUDE.md)

---

## Phase 4 — Site Assembly
*Depends on Phase 3 components and Phase 1 content*

### 4A. Page shells
- [x] Home — HomeV4Blend wired as production homepage per Ben's direction (2026-06-22)
- [x] Case Study template (2026-06-22)
- [x] About (2026-06-22)
- [x] Resume (2026-06-22)
- [x] 404 (2026-06-22)

### 4B. Case study content integration
- [x] Portfolio Rebuild — full content written (2026-07-29, ahead of Phase 7)
- [x] Upfluent (2026-06-22)
- [x] ~~Sagent~~ — unlisted 2026-07-29 pending 1C; content file intact, route removed
- [x] USAA (2026-06-22)
- [x] Sabre (2026-06-22)

### 4C. Supporting pages
- [x] About page (leadership narrative, career arc, what you're looking for) (2026-06-22)
- [x] Resume page (designed — not a wall of text) (2026-06-22)

### 4D. Responsive QA (ongoing throughout Phase 4)
*Test on real devices as you build. Mobile is not an afterthought.*
- Full-width desktop (1440px+)
- Standard desktop (1280px)
- Tablet (768px)
- Mobile (390px)
CSS audit complete (2026-06-22): all pages have responsive breakpoints; fixed missing flex-wrap on AboutPage footer (was inconsistent with homepage footer). Real-device test still needed.
Mid-width bug found and fixed (2026-07-17): at viewport widths where the two-column hero grid
is still active but has narrowed (~1000-1200px, before the 960px single-column collapse), the
"tools learnable" span in the h1 was forced `white-space: nowrap`, so it visibly overflowed
past the hero column and clipped behind the chat panel instead of wrapping. Removed the forced
nowrap — text now wraps naturally at every width. Fixing that surfaced a second bug (the
ChatInput character counter overlapping the placeholder text on an empty field) and reintroduced
CLS at the widths where the headline now wraps to 3-4 lines instead of 2 — see decisions/journal
for both. Re-verified: no overflow at any width 390-1440px, CLS <0.03 everywhere (was up to 0.58
mid-fix), Lighthouse Home still 96/100/100/100 after all three fixes.
Homepage hero layout tweak per Ben's screenshot feedback (2026-07-17): two-column breakpoint
raised 960px→1100px (was squeezing into two cramped columns at tablet widths instead of using
the full-width single-column stack); stat row (15+ yrs, $1B, etc.) reordered to appear after
the chat panel, not before, in the mobile/tablet single-column layout via CSS grid-template-areas
(desktop two-column arrangement unchanged). Re-verified CLS <0.03 and Lighthouse 96/100/100/100
still hold after this change.
Automated pass complete (2026-07-16): Playwright headless check across all 10 routes ×
1440/768/390px. Found and fixed a horizontal-overflow bug on /contact at 390px (unbreakable
email/URL strings in `.cardAddress` forcing card width past viewport — added `word-break:
break-word`). All routes now clean at all three widths. Real physical-device test still needed.

### 4E. SEO foundations
- [x] Unique meta description per page — react-helmet-async installed; Helmet added to all 8 pages (2026-06-22)
- [x] OG image per case study — tags wired to /og/{slug}.png; create 1200×630 PNGs in public/og/ before launch (2026-10-08 — on-theme placeholders for home + the four listed case studies, generated by `scripts/generate-og-images.mjs` from `CASE_STUDIES`; replace with hand-made art any time by dropping a same-named PNG in public/og/)
- [x] sitemap.xml — public/sitemap.xml created (2026-06-22)
- [x] Canonical tags pointing to viewbens.work — set via Helmet in each page (2026-06-22)
- [x] robots.txt — public/robots.txt created (2026-06-22)

### 4F. AI Chat Feature
*Live AI assistant on the portfolio — see decisions.md, 2026-06-15.
Backend setup does not depend on Phase 2/3 visual tokens and can start
independently; only the widget's visual styling depends on those.*

- [x] Architecture and safeguards plan drafted: Edge Function proxy,
      Haiku 4.5, system prompt, Upstash rate limiting, dedicated Anthropic
      Workspace with spend limit (2026-06-15)
- [x] FAB button — mobile floating chat button for continuity between
      homepage hero and docked rail (2026-06-19)
- [x] Create dedicated Anthropic Workspace + API key, set spend limit and
      email alert (2026-07-16)
- [x] Create Upstash Redis database, add REST credentials to Vercel env (2026-07-16)
- [x] Install @upstash/ratelimit and @upstash/redis (2026-06-20)
- [x] Commit api/chat.ts, api/lib/system-prompt.ts, api/lib/rate-limit.ts
      to repo (2026-06-20)
- ~~Replace [CONTACT_LINK] placeholders~~ — not applicable; system-prompt.ts used real email (ben@viewbens.work) from the start
- [x] Build frontend chat widget — UI was already built in both pages; extracted shared useChatSession hook, wired sessionMessageCount so server-side session cap actually fires, surfaced API error messages to the user (2026-06-20)
- [x] Deploy to Vercel, test endpoint with curl (2026-07-16) — verified 200 OK with streamed response after fixing a quoted-string bug in UPSTASH_REDIS_REST_URL
- [x] Abuse-prevention hardening pass (2026-07-17) — system-prompt safety clauses,
      server-side session authority (closes a fabricated-history jailbreak vector),
      real CORS enforcement, x-real-ip fix, global daily budget circuit breaker,
      security headers + CSP (report-only) in vercel.json, structured request
      logging. See decisions.md, 2026-07-17.
- [x] Verified the hardening pass against real Redis/Anthropic (2026-07-17) — added
      `scripts/verify-chat-safeguards.mjs` (drives api/chat.ts's handler directly with
      real credentials, no vercel dev needed). All checks passed: CORS rejection,
      session-cookie issuance, cross-turn history via server-side session, the
      fabricated-history injection attempt correctly ignored, all 4 jailbreak/persona
      probes declined cleanly, invalid-input handling. Rate-limit and session-cap
      boundary tests intentionally skipped (would cost ~50 real model calls) — the
      underlying Redis session mechanism they'd exercise is already proven working
      by the other checks.
- [x] Chat conversation persists across Home ⇄ Case Study navigation (2026-07-18) —
      shared ChatProvider context, once-per-session context note on landing on a case
      study, model informed of current page via a server-allowlisted pageContext field.
      Found and fixed two unrelated bugs along the way: NavBar/CaseStudyCard/"Next case"
      were plain `<a>` tags causing hard reloads (now React Router `Link`); Sabre was
      missing from the homepage work grid entirely. See decisions.md, 2026-07-18.
- [x] Move inline theme script to a nonce/hash and switch CSP from report-only to enforcing
      (2026-07-18) — done via a precomputed sha256 hash on the inline script rather than a
      nonce (Vercel's static headers can't inject a per-request nonce); see decisions.md
      2026-07-18 and `docs/testing/hardening-verification.md` Step 2 for the verification
      method (recompute the hash from `dist/index.html` and diff against `vercel.json`).
- [ ] Retune GLOBAL_DAILY_MESSAGE_CAP once the real Anthropic Workspace spend cap is known
- [ ] Tune rate limits / caps against real traffic
- [ ] Update system-prompt.ts as case studies are finalized (ongoing — revisit each time a
      case study moves to "published"). Done for Upfluent, USAA, Sabre, and Portfolio
      Rebuild; Sagent's block was replaced with an "OTHER EXPERIENCE (no case study page —
      do not offer one)" section on 2026-07-29 so the assistant can answer about the role
      without sending a visitor to a dead URL. Restore its case study block when it ships.
- [x] In-chat "get in touch" contact flow (2026-07-20) — `api/contact.ts` (new Edge
      Function, mirrors chat.ts's origin/rate-limit/fail-closed pattern), `api/lib/
      contact-limit.ts` (own per-IP + global-daily Redis budget), `api/lib/cors.ts`
      (origin allowlist extracted so chat.ts and contact.ts share one list). Client
      side: `ContactCard` component (Name/Email/Message, honeypot + fill-time anti-bot
      signals), wired into `useChatSession`'s client-side `detectContactIntent` check
      (runs against both the visitor's message and the assistant's reply) and rendered
      inline in the chat log on Home + case study pages. Sends via Resend. See
      decisions.md, 2026-07-20.
- [x] **Ben:** create a Resend account, verify the viewbens.work sending domain, add
      `RESEND_API_KEY` to Vercel env vars (see .env.example) (2026-07-22) — done and
      verified end to end: a real message sent through the live `/api/contact` on the
      `.vercel.app` deployment returned 200 and was delivered to ben@viewbens.work with
      the correct visitor Reply-To. See `scripts/verify-contact-email.mjs` for the local
      guard-path checks (honeypot, too-fast, invalid input) plus a real-send step.
- [x] Fix ContactCard ordering in the chat log (2026-08-01) — the card shipped on 2026-07-20
      rendered after the whole message list, so a follow-up question and its reply appeared
      *above* the form instead of below it (found by Ben using the live site).
      `useChatSession` now exposes `contactCardAfter` — the number of messages preceding the
      card — anchored to the turn that surfaced it, and both pages render it inside the
      message map. The anchor pins on first surface and never moves, because relocating the
      card remounts it and drops a half-typed draft. Verified in a real browser on Home and
      `/work/usaa`, including a stash-and-re-run proving the check reproduces the bug. See
      decisions.md, 2026-08-01.
- [x] Recover from the Upstash database being deleted (2026-10-08) — Upstash deleted the
      free-tier database for inactivity, and chat and contact both returned 503. Ben
      recreated it and updated the Vercel env vars; verified with a live chat reply and a
      real contact email.
- [x] Daily keep-alive cron so the free-tier database isn't deleted again (2026-10-08) —
      `api/keepalive.ts` + a `crons` entry in `vercel.json`, gated by `CRON_SECRET`. See
      decisions.md, 2026-10-08. **Removed later the same day (Ben's call)** — the cron was
      also registering on the Storybook project, which shares `vercel.json`. The database is
      unprotected against idle deletion again; see decisions.md 2026-10-08.
- [ ] Confirm the keep-alive runs in production (Vercel → Settings → Cron Jobs → Run; logs
      show `{"event":"keepalive"}`) — *obsolete: cron removed 2026-10-08*
- [ ] Log the real error in the Redis `catch` blocks in `api/chat.ts`, `api/lib/session.ts`,
      and `api/contact.ts` — today they record only `redis-unavailable`, so the deletion
      had to be diagnosed by elimination

---

## Phase 5 — QA and Pre-Launch
*Before re-pointing the domain*

- [x] Lighthouse audit — targets: 90+ performance, 100 accessibility (2026-07-16) — ran against
      the production build across all 9 routes. Final: performance 96–98, accessibility 100,
      best-practices 100, SEO 100 on every route. Three real bugs found and fixed along the way:
      (1) CLS 0.201→~0.01 on Home — the h1 typewriter effect wrapped from 1 line to 2 lines
      mid-typing because `.heroH1` only reserved `min-height` for one line, pushing the lede and
      chat panel down each time; now reserves 2 lines up front. (2) Accessibility 96→100 on
      About — inline prose links relied on color alone to stand out from surrounding text (WCAG
      1.4.1); added a permanent underline. Also fixed the NavBar wordmark's `aria-label="Ben
      Maxwell – Home"` not containing its visible text "BM_" (WCAG 2.5.3, breaks voice-control
      activation) — changed to `"BM_ — Ben Maxwell, Home"`. (3) SEO 92→100 on case study pages —
      index.html had a static canonical tag AND react-helmet-async was injecting a per-page one,
      producing two conflicting canonical URLs; removed the static one since every page already
      sets its own via Helmet. Also found and fixed the root font-loading setup: fonts were
      loaded via a blocking `@import` in index.css instead of a `<link>` in index.html (as
      tokens.css's own header comment specified but was never actually wired up) — moved to
      index.html for earlier discovery.
- [x] Cross-browser testing (Chrome, Safari, Firefox, Edge) (2026-07-16) — automated pass via
      Playwright across Chromium (Chrome/Edge engine), Firefox, and WebKit (Safari engine): all
      9 routes × 3 engines, 200 status, zero console errors, zero horizontal overflow, identical
      dark-theme background everywhere. Visual screenshot spot-check on Home confirmed consistent
      fonts/layout/color across engines. Not a substitute for real Safari-on-macOS/iOS testing —
      WebKit-the-engine and Safari-the-browser can still diverge in ways this doesn't catch.
- [ ] Mobile device testing (real devices, not just browser resize) — still open, but one
      real-device mobile bug was caught and fixed 2026-07-19: sending a message from the
      homepage's inline chat container on mobile left the reply streaming into a hidden,
      non-interactive panel while the "Ask Ben" FAB overlapped it. Fixed by handing off to
      the full-screen overlay on first submit and sharing the FAB/overlay across Home + case
      study pages via `src/components/MobileChatSurface.tsx` (case study pages had no mobile
      chat entry before this). See decisions.md 2026-07-19. Systematic real-device testing
      across the whole site is still needed. Step-by-step runbook:
      `docs/testing/mobile-safari-qa.md` (scoped 2026-07-20; simplified 2026-10-08 to a
      ~25-minute phone-only pass, with console checks on desktop Safari). Ben's task
      to run — Claude has no physical device access. Check this box and log results in
      process-journal.md once done.
      **Skipped by Ben, 2026-10-09** — launching without the real-device pass. Left
      unchecked because it wasn't done. See decisions.md 2026-10-09.
- [x] Image optimization: WebP format, lazy loading, proper srcset (2026-11-01 — WebP capped
      at 2000px, 3.0MB for 37 files; videos H.264 at 576px, 1.3MB and 2.1MB, `preload="none"`.
      No srcset and no `loading="lazy"`: galleries only mount when a tour beat or walkthrough
      step shows them, six at a time, and lazy images failed to load in the embedded test
      browser. See decisions.md 2026-11-01.)
- [x] Accessibility audit: keyboard navigation, screen reader, color contrast (2026-06-22 — 7 fixes across 6 files; see decisions.md 2026-06-22)
- [x] Full accessibility re-audit covering every component, including everything built after the
      2026-06-22 pass (2026-07-20 — 14 fixes across 16 files: landmark nesting, missing headings,
      chat log live-region handling, mobile overlay focus containment, ContactCard focus loss,
      ProcessStep/CaseStudyHero/CaseStudyCard/ImageCaption/Contact fixes, ChatInput/Input focus
      ring contrast, ThemeToggle keyboard pattern; see decisions.md 2026-07-20). Note: no live
      screen-reader (VoiceOver/NVDA) pass performed — worth doing before launch, particularly on
      the mobile chat overlay and both chat logs.
- [x] All internal links resolve correctly (2026-07-16) — found `/contact` was linked from
      every page's NavBar but never wired into App.tsx's routes (404 on click); added the
      missing route using the existing Contact component
- [x] All case study images load at correct sizes (2026-11-01 — checked in the browser at
      desktop and 375px: project galleries, theme galleries, the lightbox, and the video tile.
      A checksum and aspect-ratio pass caught two images that had been encoded from the wrong
      source; both re-encoded.)
- [x] No console errors (2026-07-16) — found and fixed a React warning on every page: `inert`
      was being set to `''` instead of `true`/`undefined`, which (per the warning) React was
      silently coercing to `false` — meaning boot-overlay/docked-chat/mobile-overlay content
      meant to be inert during those states was not actually inert. Fixed in HomeV4Blend.tsx
      (production) and HomePage.tsx (Storybook exploration)
- [x] Typography renders correctly across browsers (2026-07-16) — confirmed via the
      Chromium/Firefox/WebKit sweep above
- [x] Dark mode works across all pages and components (2026-07-16) — background color
      (`rgb(14,16,15)` / `#0e100f`) verified identical across all 9 routes × 3 viewports ×
      3 browser engines
- [x] Storybook documentation audit (2026-07-20) — the Futuristic theme (2026-07-17), mobile
      chat handoff (2026-07-19), and in-chat contact flow (2026-07-20) had outpaced Storybook
      and `docs/ai-component-guide.md`. Closed: `MobileChatSurface` and `ThemeToggle` had zero
      Storybook coverage (no story, no MDX) despite both being production components — added
      full story + MDX pairs for each; `ai-component-guide.md`'s Homepage entry still documented
      the retired `HomePage.tsx` instead of the live `HomeV4Blend.tsx` — corrected, plus added
      `ThemeToggle`/`MobileChatSurface` to the Decision Tree and Component Reference, and a
      Futuristic-theme subsection to Foundations; `Foundations/Colors` and `Foundations/Typography`
      Storybook stories got matching Futuristic-theme token tables; `Homepage.stories.tsx`,
      `explorations/Blend.stories.tsx`, and `CaseStudyPage.stories.tsx` didn't demonstrate the new
      inline `ContactCard` state — added a Storybook-only `forceShowContactCard` prop
      (`HomeV4Blend.tsx`, `CaseStudyPage.tsx`, following the existing `forceHover`/`forceFocused`
      convention) and a story variant on each. See decisions.md 2026-07-20 (Storybook
      documentation audit entry).

---

## Phase 6 — Launch

- [x] Re-point viewbens.work DNS to new Vercel project (2026-10-26 — Ben, at GoDaddy: four
      Squarespace A records replaced with Vercel's, `www` CNAME moved off Squarespace; mail,
      Resend, and `system` records untouched. Vercel's primary domain flipped from `www` to
      the apex, which the chat allowlist and canonical URLs require.)
- [x] Verify SSL certificate is active (2026-10-26 — Let's Encrypt certs for both
      `viewbens.work` and `www.viewbens.work`)
- [x] Verify all routes resolve (no 404s on direct URL access) (2026-10-26 — all 8 routes,
      sitemap, robots, OG images, and favicon return 200 with per-page preview tags)
- [x] Smoke test every page and case study (2026-10-26 — plus a live chat reply on
      viewbens.work and the contact endpoint passing origin and Redis checks)
- [x] Verify Storybook subdomain is live (2026-10-26 — `system.viewbens.work` 200 with its
      own headers)
- [ ] Submit sitemap to Google Search Console
- [ ] Write process-journal.md launch entry

---

## Phase 7 — Meta Case Study
*Written after launch — the site is the proof*

- [x] Write full case study draft using process-journal and key-insights
      as source material (2026-07-29 — pulled forward from post-launch)
- [ ] Integrate build process screenshots captured during Phases 3-5
      *(unblocked: three captioned figure slots are live in `portfolio-rebuild.ts`; adding a
      screenshot is dropping a file in `public/case/portfolio/` and adding `src` + `alt`)*
- [x] Write "What Claude couldn't do" section explicitly (2026-07-29 — lands in
      `whatWasHard`, blending three angles per Ben's direction)
  - Positioning statement
  - Visual identity direction
  - Which work to lead with
  - What to leave out of each case study
  - The decision to use this project as lead case study
- [x] Write "What failed or was redirected" section (2026-07-29 — the two-pass audit and the
      Version A/B override)
- [ ] Before/after comparison (existing site vs. rebuilt site)
- [x] Publish and replace Phase 4 placeholder (2026-07-29)
- [x] Re-run Lighthouse to confirm the `96–100` figure the page now claims — the recorded
      numbers predate the contact flow and mobile chat overlay
- [x] Rewrite the case study around the chat-first pivot and re-list it in the chat with a
      starter prompt (2026-11-01 — Ben reviewed and approved the copy; see decisions.md)
      *(2026-10-08 re-run, Lighthouse 12.2.1, production build via `vite preview`: mobile
      preset 88–91 performance, 100/100/100 elsewhere on all 8 routes; desktop preset Home
      99/100/100/100. The 2026-07-16 commit measured the same 89–91 in the same environment,
      so this is a measurement-environment difference, not a code regression — but the
      `96–100` claim is still unconfirmed. Left unchecked until it's confirmed with
      PageSpeed Insights against the deployed site.)*
      *(2026-10-08 later, local Mac re-run, same Lighthouse 12.2.1 + `vite preview`, mobile
      preset, two runs per page: Home 96/100/100/100; portfolio, upfluent, usaa, sabre, about,
      resume, contact all 98/100/100/100. Supports `96–100`. An unmerged 2026-09-25 branch had
      measured Home at 92–95 and proposed changing the copy to `92–100`; that change was
      dropped (branch deleted) because it no longer reproduces. PSI on the deployed URL is
      still the confirming check.)*
      *(2026-10-08, resolved: PageSpeed Insights was unavailable — the API's shared daily
      quota was exhausted and the web tool never returned — so Lighthouse 12.2.1 ran from
      Ben's Mac against the live `bmax-portfolio.vercel.app`, mobile preset, two runs per
      page. Home 94/94; every other page 97–98 on warm runs (two cold first loads scored 89
      and 92 and recovered to 97 on repeat); 100/100/100 everywhere. Copy changed to
      `94–100` per the "change the copy, not the number" rule — Ben's call. See decisions.md
      2026-10-08.)*
- [ ] Write final process-journal.md entry

---

## Side project — Ready About: Sailing (`/ready-about`)
*Spec: the Ready About launch kit (mockup v9 + spec, Dec 5 launch decisions win). See
decisions.md 2026-12-07.*

- [x] Page at `/ready-about` from existing components plus five page pieces (2026-12-07)
- [x] `ROUTE_META` entry, sitemap line, share image `public/og/ready-about.jpg` (2026-12-07)
- [x] Chat: `ready-about` tour, first `SIDE_PROJECTS` entry, brief block, `TOPIC_CONTEXT`
      entry (2026-12-07)
- [x] Stories: `Components/Ready About`, `Pages/Ready About`, ImageCaption custom media
      (2026-12-07)
- [x] Branch pushed for a Vercel preview (2026-12-07)
- [ ] Ben reviews the preview
- [ ] Hero loop: drop `hero-1080.webm` / `hero-1080.mp4` into `public/ready-about/`
- [ ] Later file swaps: final reel, release-build re-shoots, frigate peel, "Get the game" link
- [ ] Merge to main

---

## Critical Path

**Visual style references** — resolved (Phase 2 complete, 2026-06-17). No longer blocking.

**Sagent content** — your strongest Director-level evidence. Starts from
zero. Still open, and now the only case study not on the site: as of 2026-07-29 it's
unlisted rather than shipping holding copy, so the cost of it staying unwritten is a missing
case study rather than a visibly broken one. Re-listing is trivial once 1C is done.

**Remaining Phase 3 blocker before Phase 4 can start:**
- Storybook deploy (3G) — all Layers and tooling complete; deploy is the last gate

All component layers, page templates, tooling (Prettier, path aliases), and README are complete as of 2026-06-20.

---

## Ongoing Commitments Throughout All Phases

- **process-journal.md:** Updated at the end of every working session
- **decisions.md:** Updated whenever a significant choice is made
- **Screenshot habit:** Capture key Claude conversation moments as they happen
- **Commit messages:** Meaningful and readable — the repo is a portfolio artifact
- **CLAUDE.md:** Updated when decisions change — drift starts with stale instructions

---

*Last updated: 2026-06-22 — WCAG AA accessibility audit complete: 7 fixes across 6 files
(Button focus ring, CaseStudyPage skip link + labeled nav + 3 focus rings, AboutPage footer
landmark, NavBar aria-label, Contact new-tab announcements). ai-component-guide.md updated
with Accessibility Patterns section. React Router installed; App.tsx rewritten with
BrowserRouter and all 10 routes; vercel.json SPA rewrite added. src/content/ created with
5 typed CaseStudyContent objects (usaa full, upfluent full, sabre full, sagent placeholder,
portfolio-rebuild placeholder). Phase 4A/4B/4C marked complete.*
*See also: decisions.md — significant choices and reasoning*
*See also: key-insights.md — strategic insights from initial analysis*
*See also: process-journal.md — running build log*