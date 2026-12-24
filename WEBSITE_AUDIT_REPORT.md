# Vaastu.lk Website Quality & Launch Readiness Audit Report

- **Target URL:** `https://vaastu-lk.vercel.app/` (planned production domain: `https://vaastu.lk/`)
- **Audit Type:** Read-Only Quality & Launch Readiness Audit (Source Code + Build Output + Live HTTP Verification)
- **Audit Date:** 2026-12-24
- **Constraint Compliance:** No source files, configurations, packages, or deployments were modified.

---

## Executive Summary & `vaastu.lk` Launch Readiness

| Area | Status | Notes |
| --- | --- | --- |
| **Core Build & Live Serving** | Pass | `https://vaastu-lk.vercel.app/` returns HTTP `200`, `logo.png` and `/magazines/magazine-01.pdf` return HTTP `200`. |
| **Asset Integrity** | Pass | All 58 local image/PDF paths referenced in `catalog.ts`, `projects3d.ts`, and `magazines.ts` exist in `public/`. |
| **Critical Defects** | **0** | No Critical application crashes or broken core asset paths found in static/HTTP inspection. |
| **High Issues** | **4** | Missing legal pages, missing SEO/OG/`robots.txt`/`sitemap.xml`, unoptimized 4–9.4 MB 3D photos, and unsplit 1.18 MB JS bundle. |
| **Medium Issues** | **6** | Eager 25+ MB PDF fetching for magazine covers, DNS not yet pointed to Vercel, form phone validation & clipboard fallback, modal accessibility, RLS/admin footer exposure, `_redirects` vs `vercel.json`. |
| **Low Issues** | **3** | Missing empty-state UI in gallery/magazines, `BookReaderModal` memory usage for large PDFs, `index.html` static Sinhala title vs English default. |
| **Untested Items** | **Listed** | Live Chrome DOM rendering, mobile viewport (`390px`) visual layout, and interactive browser flows were not executed because Chrome remote debugging (`DevToolsActivePort`) was unavailable. |

**Launch Verdict for `vaastu.lk`:** **Conditional Go (Fix High-priority items + DNS cutover recommended before public marketing launch).**

---

## 1. Verified Defects

### Critical Severity
*No Critical defects were identified during static code, build, and HTTP endpoint verification.*

---

### High Severity

#### H-1. Missing Legal & Policy Pages (Privacy Policy, Terms & Conditions, Shipping/Refund Policy)
- **Affected Area:** Footer & Checkout/Booking flows (`src/App.tsx`, `src/components/CartDrawer.tsx`, `src/components/ConsultationBooking.tsx`)
- **Evidence:**
  - `src/App.tsx` (lines 835–895) footer Quick Links only include `Magazines`, `Store`, `Book Consultation`, `Admin Panel`, and `Vaastu.tools/si`. No Privacy Policy, Terms & Conditions, or Courier/Refund Policy links or pages exist.
  - `CartDrawer.tsx` and `ConsultationBooking.tsx` collect customer PII (name, phone/WhatsApp, delivery address, bank transfer reference) and display bank account details (`Seylan Bank`) for direct deposits.
- **Recommended Correction:** Add bilingual (EN/SI) Privacy Policy, Terms & Conditions, and Courier Delivery & Refund Policy modals or dedicated routes linked from the footer.
- **Acceptance Criteria:**
  - Footer displays clickable links for Privacy Policy, Terms & Conditions, and Delivery/Refund Policy in both English and Sinhala.
  - Each policy clearly states how WhatsApp/order data is used, courier timeframes, and refund/cancellation terms.

#### H-2. Missing `robots.txt`, `sitemap.xml`, Canonical URL, and Open Graph / Social Meta Tags
- **Affected Area:** SEO & Social Sharing (`index.html`, `public/`)
- **Evidence:**
  - Live HTTP checks returned `404 NOT_FOUND` for both `https://vaastu-lk.vercel.app/robots.txt` and `https://vaastu-lk.vercel.app/sitemap.xml`.
  - `index.html` (lines 1–23) lacks `<link rel="canonical" href="https://vaastu.lk/" />`, Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`), and Twitter Card tags.
  - `index.html` `<title>` and `<meta name="description">` are hardcoded in Sinhala only, while the app now defaults to English (`en`).
- **Recommended Correction:**
  - Add `public/robots.txt` and `public/sitemap.xml` referencing `https://vaastu.lk/`.
  - Add canonical, Open Graph, and Twitter meta tags in `index.html` (with an English/bilingual title and `og:image` pointing to a social preview image).
- **Acceptance Criteria:**
  - `/robots.txt` and `/sitemap.xml` return HTTP `200` on `vaastu.lk`.
  - Link previews on WhatsApp, Facebook, and LinkedIn display the Vaastu.lk title, description, and preview image.

#### H-3. Unoptimized Multi-Megabyte 3D Portfolio Images (Up to 9.38 MB Each)
- **Affected Area:** 3D Architectural Portfolio (`public/projects/3d/`, `src/components/ProjectsGallery.tsx`)
- **Evidence:**
  - File size inspection of `public/` showed oversized JPEGs:
    - `Bomiriya Sandamali.jpg`: **9.38 MB**
    - `Mr.Indika Chilaw.jpg`: **8.96 MB**
    - `Mrs.Gauri Gonaduwa.jpg`: **8.80 MB**
    - `Mr.Chandana Gampaha.jpg`: **8.37 MB**
    - `FRONT ELEVATION 1.jpg`: **5.58 MB**
    - `Mr.Fonseka Galanigama.jpg`: **5.34 MB**
    - Plus several other images between 4.1 MB and 4.5 MB.
- **Recommended Correction:** Compress and resize portfolio images (e.g., max 1600px width, WebP or optimized JPEG ~150–350 KB each) while preserving visual quality.
- **Acceptance Criteria:**
  - All 3D portfolio images in `public/projects/` are under 500 KB (ideally ~150–350 KB) with no visible quality degradation.
  - Total page transfer size when viewing the full gallery drops by >85%.

#### H-4. Large Unsplit Main JavaScript Bundle (1.18 MB)
- **Affected Area:** Initial Page Load Performance (`src/App.tsx`, `vite.config.ts`)
- **Evidence:**
  - `vite build` outputs `dist/assets/index-Cg1vrjfS.js` at **1,177.83 kB** (333.01 kB gzipped), triggering Vite's >500 kB chunk warning.
  - Heavy components (`BookReaderModal`, `AdminPanelModal`, `react-pageflip`, `pdfjs-dist`) are statically imported in `App.tsx` / `MagazinesSection.tsx` instead of lazy-loaded.
- **Recommended Correction:** Use `React.lazy()` and `<Suspense>` for `BookReaderModal`, `AdminPanelModal`, and `CartDrawer` (when opened), and configure `build.rollupOptions.output.manualChunks` in `vite.config.ts` if needed.
- **Acceptance Criteria:**
  - Initial JS entry chunk is under 500 kB uncompressed.
  - `BookReaderModal` and `AdminPanelModal` chunks are fetched only when a user opens a magazine or the admin panel.

---

### Medium Severity

#### M-1. Eager PDF Fetching for Magazine Covers (~25+ MB on Initial Load) & Silent Cover Error State
- **Affected Area:** Digital Magazines Section (`src/components/MagazinesSection.tsx`, lines 14–54)
- **Evidence:**
  - `MagazineCoverThumb` invokes `pdfjsLib.getDocument({ url: pdfUrl })` for all 5 built-in magazines immediately on mount (`magazine-01.pdf` through `magazine-05.pdf`, 5–7 MB each).
  - `.catch(() => {})` silently ignores failures, leaving `"Loading cover..."` indefinitely with no error fallback.
- **Recommended Correction:**
  - Pre-generate lightweight JPEG/WebP cover thumbnails for built-in magazines (or lazy-load cover rendering via `IntersectionObserver`), and show a clean cover fallback title/badge if a PDF cover fails to render.
- **Acceptance Criteria:**
  - Initial page load does not download 25+ MB of magazine PDFs before the user scrolls to or opens a magazine.
  - Failed cover renders display a clean static cover card instead of a permanent loading spinner.

#### M-2. `vaastu.lk` Domain DNS Not Yet Pointed to Vercel
- **Affected Area:** Production Hosting & Custom Domain (`vaastu.lk`, `www.vaastu.lk`)
- **Evidence:**
  - Vercel domain check (`get_domain_config`) confirmed `vaastu.lk` and `www.vaastu.lk` are added to the project (`verified: true`), but DNS still resolves to `3.137.108.170` / `3.136.232.26` (`misconfigured: true`).
- **Recommended Correction:** At the domain registrar/DNS provider, update `@` `A` record to `216.198.79.1` (or `64.29.17.1`) and `www` `CNAME` to `0c0e0a0209fe708e.vercel-dns-017.com.` while preserving existing `MX`/`TXT` email records.
- **Acceptance Criteria:**
  - `https://vaastu.lk` and `https://www.vaastu.lk` resolve to Vercel with valid SSL certificates and `misconfigured: false`.

#### M-3. Missing Phone Format Validation & Clipboard Error Handling in Forms
- **Affected Area:** Order Checkout & Consultation Booking (`src/components/CartDrawer.tsx`, `src/components/ConsultationBooking.tsx`)
- **Evidence:**
  - Phone inputs (`type="tel"`) only validate non-empty text (`required` / `.trim()`), allowing invalid values (e.g., `"abc"` or `"123"`).
  - `CartDrawer.tsx` (`handleCopyBank` line 55, `handleCopyOrder` line 82) calls `navigator.clipboard.writeText(...)` without `try/catch` or fallback if clipboard permissions are denied.
- **Recommended Correction:** Add Sri Lankan/international phone validation (e.g., 9–15 digits allowing `+`, spaces, hyphens) with clear EN/SI error messages, and wrap clipboard calls in `try/catch` with user feedback on failure.
- **Acceptance Criteria:**
  - Invalid phone numbers show a clear validation message in the active language before opening WhatsApp.
  - Denied clipboard access shows a friendly fallback message instead of an unhandled promise rejection.

#### M-4. Accessibility (a11y) Gaps in Modals, Buttons, and Form Labels
- **Affected Area:** `CartDrawer.tsx`, `BookReaderModal.tsx`, `ProjectsGallery.tsx`, `AdminPanelModal.tsx`, `VaastuToolsSection.tsx`, `ConsultationBooking.tsx`
- **Evidence:**
  - `CartDrawer.tsx` (lines 141–154): Quantity `-` and `+` buttons lack `aria-label`.
  - Multiple `<label>` elements in `CartDrawer.tsx`, `ConsultationBooking.tsx`, and `AdminPanelModal.tsx` are not linked to inputs via `htmlFor`/`id`.
  - Modals/drawers lack `role="dialog"` and `aria-modal="true"`.
  - Pressing `Escape` closes `BookReaderModal` and `ProjectsGallery` lightbox, but does **not** close `CartDrawer`, `AdminPanelModal`, or `VaastuToolsSection` preview modal.
- **Recommended Correction:** Add `role="dialog"`, `aria-modal="true"`, `Escape` key handlers, `aria-label` on icon-only buttons, and `htmlFor`/`id` bindings on form fields.
- **Acceptance Criteria:**
  - All modals/drawers announce as dialogs to screen readers and close on `Escape`.
  - Every icon-only button has an accessible `aria-label` and every form input has a programmatically associated `<label>`.

#### M-5. Public Footer Exposes Admin Login & RLS Policies Allow Any Authenticated User
- **Affected Area:** Admin Security (`src/App.tsx`, Supabase RLS policies on `public.magazines`, `public.projects_3d`, `storage.objects`)
- **Evidence:**
  - `src/App.tsx` (lines 859–866) places a visible `Admin Panel` button in the public footer.
  - Supabase RLS write policies (`INSERT`, `UPDATE`, `DELETE`) currently check `(select auth.uid()) is not null` (`TO authenticated`). If public signups remain enabled in Supabase Auth, any newly registered user could theoretically insert/delete records.
- **Recommended Correction:**
  - Disable public signups in Supabase Auth settings and/or tighten RLS write policies to check the specific admin user ID/email (`(select auth.jwt() ->> 'email') = 'admin@vaastu.lk'`).
  - Optionally remove the public `Admin Panel` link from the footer and keep access via `/#admin`.
- **Acceptance Criteria:**
  - Only the designated admin account can write/delete in `magazines`, `projects_3d`, and storage buckets, even if another user account exists.

#### M-6. Unused Netlify `_redirects` File & Missing `vercel.json` Security/Cache Headers
- **Affected Area:** Hosting Configuration (`public/_redirects`)
- **Evidence:**
  - `public/_redirects` contains `/* /index.html 200` (Netlify syntax, ignored by Vercel).
  - No `vercel.json` exists to set security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options`) or cache headers for static assets/PDFs.
- **Recommended Correction:** Add `vercel.json` with SPA rewrites and standard security headers, and remove the unused `public/_redirects` (if not deploying to Netlify).
- **Acceptance Criteria:**
  - HTTP responses on `vaastu.lk` include `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

---

### Low Severity

#### L-1. Missing Empty-State UI in `ProjectsGallery.tsx` and `MagazinesSection.tsx`
- **Affected Area:** `src/components/ProjectsGallery.tsx`, `src/components/MagazinesSection.tsx`
- **Evidence:** Neither component renders an empty-state fallback if `visibleProjects.length === 0` or `magazines.length === 0`.
- **Recommended Correction:** Add a clean bilingual empty-state card when a list is empty.
- **Acceptance Criteria:** Empty arrays render a friendly message rather than a blank section.

#### L-2. `BookReaderModal.tsx` Pre-Renders All PDF Pages as In-Memory Data URLs
- **Affected Area:** `src/components/BookReaderModal.tsx` (lines 113–135)
- **Evidence:** Sequential rendering of all pages (`1..total`) into `pageImages` state works for 20-page issues, but larger future PDFs (50–100+ pages) could consume significant browser memory on mobile devices.
- **Recommended Correction:** Keep as-is for short magazines, or window/lazy-render pages around `currentPage` if larger issues are uploaded later.
- **Acceptance Criteria:** Memory usage remains stable when reading 50+ page magazines on mobile.

#### L-3. Static Sinhala `<title>` and `<meta name="description">` in `index.html`
- **Affected Area:** `index.html` (lines 7–11)
- **Evidence:** Although the default UI language was switched to English (`en`), `index.html` still has a Sinhala-only `<title>` and `<meta name="description">`.
- **Recommended Correction:** Update `index.html` `<title>` and `<meta name="description">` to English or bilingual format matching the default landing language.
- **Acceptance Criteria:** Search engine results and browser tabs match the default English landing experience.

---

## 2. Optional Improvements (Non-Defects)

1. **Product Search & Sorting in Store:** Add a quick search bar or sort option in the Store section as book/course counts grow.
2. **Booking Date `min` Attribute:** Set `min={today}` on `<input type="date">` in `ConsultationBooking.tsx` to prevent selecting past dates.
3. **Cart Persistence Toast / Drawer Auto-Open Option:** Provide a subtle toast or quick "View Cart" action when adding items so mobile users immediately notice the updated cart count.
4. **Structured Data (JSON-LD):** Add `LocalBusiness` / `Organization` and `Book` schema.org JSON-LD in `index.html` for richer Google Search results in Sri Lanka.
5. **Vercel Analytics / Speed Insights:** Enable Vercel Web Analytics to monitor real visitor traffic and Core Web Vitals once `vaastu.lk` goes live.

---

## 3. Untested Items

The following items could **not** be tested during this audit and require manual verification (or re-running the browser audit with Chrome remote debugging enabled via `chrome://inspect/#remote-debugging`):

1. **Live Browser Rendering & Visual Layout (Desktop & Mobile `390px`):**
   - Horizontal overflow check, mobile hamburger menu interaction, Sinhala (`Noto Sans Sinhala`) glyph rendering/line-height in live Chrome, and sticky header behavior.
2. **Interactive Client-Side Flows in Live Browser:**
   - Opening the Magazine Flipbook (`HTMLFlipBook` page-turn animation, zoom controls, PDF download) and checking for any runtime console errors.
   - Lightbox navigation (`ArrowLeft`/`ArrowRight`/click) in `ProjectsGallery`.
   - `VaastuToolsSection` live iframe embed (`https://vaastu.tools/si` — verify `X-Frame-Options` / CSP allows embedding inside `vaastu.lk`).
   - Admin Panel login (`admin@vaastu.lk`), Supabase Storage PDF/image upload, and delete flows end-to-end in the live UI.
3. **External Third-Party Links & Actions:**
   - Social media profile URLs (YouTube, Facebook, Instagram, TikTok, LinkedIn), Google Maps embed & directions link, and `wa.me/94777892057` WhatsApp pre-filled message handoff.

---

*Awaiting your approval before implementing any changes.*
