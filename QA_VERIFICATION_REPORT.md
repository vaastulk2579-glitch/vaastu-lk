# Vaastu.lk — QA Verification Report & Supabase Rollback SQL

- **Date:** 2026-12-24
- **Workspace:** `d:\Our Software New\VAASTU.LK`
- **Build Command:** `npm.cmd run build` (`tsc -b && vite build`) — **PASS** (0 errors, 2.16s)

---

## 1. Headless Edge Browser QA Results (14 Routes)

Tested against the local Vite dev server (`http://localhost:4173`) using Microsoft Edge (`--headless=new --dump-dom`). All 14 routes rendered non-empty React DOM (`hasRootContent: true`) with valid `canonical`, `og:url`, `og:locale`, `meta[name="description"]`, `hreflang` (`si`, `en`, `x-default`), and 1 `LocalBusiness` JSON-LD script.

| Route | `lang` | `og:locale` | `canonical` | `<h1>` | Notes |
| --- | --- | --- | --- | --- | --- |
| `/` | `en` | `en_LK` | `https://vaastu.lk/en` | `Build a Harmonious Home with Authentic Vaastu Shastra` | OK |
| `/en/shop` | `en` | `en_LK` | `https://vaastu.lk/en/shop` | `Vaastu Books & Precision Compass` | OK |
| `/si/consultations` | `si` | `si_LK` | `https://vaastu.lk/si/consultations` | `වාස්තු විද්‍යා උපදේශන පැකේජ` | OK |
| `/en/projects` | `en` | `en_LK` | `https://vaastu.lk/en/projects` | *(none)* | Minor: uses `<h2>` instead of `<h1>` |
| `/si/privacy-policy` | `si` | `si_LK` | `https://vaastu.lk/si/privacy-policy` | `පෞද්ගලිකත්ව ප්‍රතිපත්තිය (කෙටුම්පත)` | Draft notice rendered; fallback `<title>` |
| `/en/terms-and-conditions` | `en` | `en_LK` | `https://vaastu.lk/en/terms-and-conditions` | `Terms & Conditions (Draft)` | Draft notice rendered; fallback `<title>` |
| `/en/refund-policy` | `en` | `en_LK` | `https://vaastu.lk/en/refund-policy` | `Refund Policy (Draft)` | Draft notice rendered; fallback `<title>` |
| `/en/delivery-policy` | `en` | `en_LK` | `https://vaastu.lk/en/delivery-policy` | `Delivery Policy (Draft)` | Draft notice rendered; fallback `<title>` |
| `/en/courses` | `en` | `en_LK` | `https://vaastu.lk/en/courses` | `Practical Vaastu Online Courses` | OK |
| `/si/magazines` | `si` | `si_LK` | `https://vaastu.lk/si/magazines` | *(none)* | Minor: uses `<h2>` instead of `<h1>` |
| `/en/tools` | `en` | `en_LK` | `https://vaastu.lk/en/tools` | *(none)* | Minor: uses `<h2>` instead of `<h1>` |
| `/en/about` | `en` | `en_LK` | `https://vaastu.lk/en/about` | *(none)* | Minor: uses `<h2>` instead of `<h1>` |
| `/en/contact` | `en` | `en_LK` | `https://vaastu.lk/en/contact` | `Vaastu Centre — Maharagama` | OK |
| `/en/nonexistent-test-404` | `en` | `en_LK` | `https://vaastu.lk/en/nonexistent-test-404` | `404` | 404 fallback renders cleanly |

---

## 2. SEO, Floor Plan Selector & Legal Notices Verification

### SEO (`src/utils/seo.ts`, `src/App.tsx`, `public/robots.txt`, `public/sitemap.xml`, `vercel.json`)
- **Verified:** `applySeo()` dynamically updates `<html lang>`, `<title>`, `meta[name="description"]`, `og:*`, `twitter:*`, `link[rel="canonical"]`, `hreflang` (`si`, `en`, `x-default`), and `LocalBusiness` JSON-LD on route/language changes.
- **Verified:** `public/robots.txt` allows crawling and points to `https://vaastu.lk/sitemap.xml`. `public/sitemap.xml` lists all 15 primary routes. `vercel.json` configures SPA rewrites (`/(.*) -> /index.html`), security headers, and asset cache headers.
- **Minor Improvement Candidates (Non-blocking):**
  - Add page-specific `<title>` cases in `src/App.tsx` for `privacy-policy`, `terms-and-conditions`, `refund-policy`, and `delivery-policy`.
  - Ensure `/projects`, `/magazines`, `/tools`, and `/about` render a single `<h1>` heading.

### Floor Plan Selector & Consultation Booking (`src/pages/CatalogPages.tsx`, `src/pages/DetailPages.tsx`, `src/components/ConsultationBooking.tsx`, `src/App.tsx`)
- **Verified:** Per-sq.ft consultation packages (`pkg.perSqFt` / `item.perSqFt`) render a numeric floor area input (`id="consult-sqft"` and `id="detail-sqft"`, `min={100}`, `step={50}`) that dynamically calculates `planSqFt * priceLkr` and passes the formatted floor area note into `handleBookConsultation()` -> `ConsultationBooking`.
- **Verified:** `ConsultationBooking.tsx` includes optional floor plan file reference selection (`id="booking-plan-file"`, `.pdf,image/jpeg,image/png,image/webp`, 10MB guard) and site visit fee notice when `site_visit` mode is selected.

### Legal Notices (`src/pages/DetailPages.tsx`, `src/App.tsx`)
- **Verified:** All 4 legal routes (`/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, `/delivery-policy`) render `LegalPageView` with bilingual Draft banners (`Draft Notice: This policy is a draft pending owner approval. Bracketed items [...] must be confirmed before final publication.`).

---

## 3. Supabase Admin & RLS Audit + Rollback SQL

### Current Live State (`vaastu-lk` / `nxihwwhyrcyicatcgksb`)
- **Auth User:** `bc959fd6-abd7-44bd-840f-1610e78a9ee6` (`admin@vaastu.lk`, `role: authenticated`, `confirmed: true`).
- **Active RLS Policies:**
  - `public.magazines` & `public.projects_3d`: Public `SELECT` (`true`); `authenticated` `INSERT` / `UPDATE` / `DELETE` when `(SELECT auth.uid()) IS NOT NULL`.
  - `storage.objects`: Public `SELECT` for buckets `magazines` and `projects`; `authenticated` `INSERT` / `UPDATE` / `DELETE` for those buckets when `(SELECT auth.uid()) IS NOT NULL`.

### Rollback SQL (Restores Current `authenticated` RLS Policies)
If you apply stricter admin-UID-only policies later and need to roll back to the current working state, run:

```sql
-- Rollback RLS policies on public.magazines
DROP POLICY IF EXISTS "Authenticated admin can insert magazines" ON public.magazines;
DROP POLICY IF EXISTS "Authenticated admin can update magazines" ON public.magazines;
DROP POLICY IF EXISTS "Authenticated admin can delete magazines" ON public.magazines;

CREATE POLICY "Authenticated admin can insert magazines"
  ON public.magazines FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can update magazines"
  ON public.magazines FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) IS NOT NULL)
  WITH CHECK ((SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can delete magazines"
  ON public.magazines FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) IS NOT NULL);

-- Rollback RLS policies on public.projects_3d
DROP POLICY IF EXISTS "Authenticated admin can insert 3d projects" ON public.projects_3d;
DROP POLICY IF EXISTS "Authenticated admin can update 3d projects" ON public.projects_3d;
DROP POLICY IF EXISTS "Authenticated admin can delete 3d projects" ON public.projects_3d;

CREATE POLICY "Authenticated admin can insert 3d projects"
  ON public.projects_3d FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can update 3d projects"
  ON public.projects_3d FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) IS NOT NULL)
  WITH CHECK ((SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can delete 3d projects"
  ON public.projects_3d FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) IS NOT NULL);

-- Rollback RLS policies on storage.objects
DROP POLICY IF EXISTS "Authenticated admin can upload magazine and project files" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated admin can update magazine and project files" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated admin can delete magazine and project files" ON storage.objects;

CREATE POLICY "Authenticated admin can upload magazine and project files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text]) AND (SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can update magazine and project files"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text]) AND (SELECT auth.uid()) IS NOT NULL)
  WITH CHECK (bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text]) AND (SELECT auth.uid()) IS NOT NULL);

CREATE POLICY "Authenticated admin can delete magazine and project files"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text]) AND (SELECT auth.uid()) IS NOT NULL);
```
