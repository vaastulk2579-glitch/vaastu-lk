# Vaastu.lk — Pre-Production Review: Test Results, Supabase Security SQL & Legal Checklist

- **Date:** 2026-12-24
- **Build (`tsc -b && vite build`):** PASS (0 errors, 7.41s)

---

## 1. End-to-End Functional & Responsive QA Results (Headless Chrome CDP)

### SEO & `<h1>` Verification
- `/en/projects`: `lang="en"`, `title="3D Architectural Portfolio | Vaastu.lk"`, `h1="Completed Vaastu 3D House Designs"`
- `/si/magazines`: `lang="si"`, `title="නොමිලේ ඩිජිටල් සඟරා | Vaastu.lk"`, `h1="වාස්තු විද්‍යා සඟරා පොතක් මෙන් කියවන්න"`
- `/en/tools`: `lang="en"`, `title="Digital Vaastu Tools | Vaastu.lk"`, `h1="Free Online Vaastu Calculators & Compass"`
- `/en/about`: `lang="en"`, `title="About J. Godakanda Arachchi | Vaastu.lk"`, `h1="The Creative Practice of J. Godakanda Arachchi"`
- `/si/privacy-policy`: `lang="si"`, `title="පෞද්ගලිකත්ව ප්‍රතිපත්තිය | Vaastu.lk"`, `h1="පෞද්ගලිකත්ව ප්‍රතිපත්තිය (කෙටුම්පත)"`
- `/en/terms-and-conditions`: `lang="en"`, `title="Terms & Conditions | Vaastu.lk"`, `h1="Terms & Conditions (Draft)"`
- `/en/refund-policy`: `lang="en"`, `title="Refund Policy | Vaastu.lk"`, `h1="Refund Policy (Draft)"`
- `/en/delivery-policy`: `lang="en"`, `title="Delivery Policy | Vaastu.lk"`, `h1="Delivery Policy (Draft)"`

### Functional E2E Flows
- **Shopping Cart & Shipping Calculations (`/en/shop`):** Cart drawer opened, courier fee (`LKR 450`) applied for orders under `LKR 5,000`, and switched to `FREE` automatically when quantity increased subtotal to `LKR 5,000+`.
- **Consultation Booking Form (`/en/consultations`):** Misleading `<input type="file">` removed (`fileInputCount: 0`); honest WhatsApp attachment guide displayed; invalid phone (`123`) blocked; valid submission generated `https://wa.me/...` URL.
- **Language Switch (`/`):** Toggling language switched `document.documentElement.lang` from `en` to `si` and updated URL to `/si`.
- **Project Gallery (`/en/projects`):** 12 initial project cards rendered; clicking a card navigates to `/en/projects/:id` (`ProjectDetailPage`).
- **Magazine Reader (`/en/magazines`):** Clicking "Read" opened lazy-loaded `BookReaderModal` (`role="dialog"`, `Vaastu Magazine — Issue 01`).

### Responsive Layout Check (`hasHorizontalOverflow: false` across all tested routes)
- Tested `/`, `/en/shop`, `/si/consultations`, `/en/projects` at `320px` (desktop Chrome minimum viewport `394px`), `390px` (`393px`), `768px`, and `1440px`: **0 horizontal overflow** on all routes.

---

## 2. Revised Supabase Security Migration & Rollback SQL (For Review Only — Not Executed)

Currently, `public.magazines`, `public.projects_3d`, and `storage.objects` allow any `authenticated` user (`(SELECT auth.uid()) IS NOT NULL`) to insert/update/delete. The revised migration restricts write operations strictly to the two verified admin UIDs:
- `bc959fd6-abd7-44bd-840f-1610e78a9ee6` (`admin@vaastu.lk`)
- `dacaf088-53dc-48e1-9728-b8c9cc4cbb5a` (`vaastulk2579@gmail.com`)

### A. Revised Security Migration SQL

```sql
-- Restrict write policies to the verified admin UIDs (admin@vaastu.lk, vaastulk2579@gmail.com)
-- Admin UUIDs:
--   bc959fd6-abd7-44bd-840f-1610e78a9ee6 (admin@vaastu.lk)
--   dacaf088-53dc-48e1-9728-b8c9cc4cbb5a (vaastulk2579@gmail.com)

-- 1. public.magazines
DROP POLICY IF EXISTS "Authenticated admin can insert magazines" ON public.magazines;
DROP POLICY IF EXISTS "Authenticated admin can update magazines" ON public.magazines;
DROP POLICY IF EXISTS "Authenticated admin can delete magazines" ON public.magazines;

CREATE POLICY "Authenticated admin can insert magazines"
  ON public.magazines FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

CREATE POLICY "Authenticated admin can update magazines"
  ON public.magazines FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]))
  WITH CHECK ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

CREATE POLICY "Authenticated admin can delete magazines"
  ON public.magazines FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

-- 2. public.projects_3d
DROP POLICY IF EXISTS "Authenticated admin can insert 3d projects" ON public.projects_3d;
DROP POLICY IF EXISTS "Authenticated admin can update 3d projects" ON public.projects_3d;
DROP POLICY IF EXISTS "Authenticated admin can delete 3d projects" ON public.projects_3d;

CREATE POLICY "Authenticated admin can insert 3d projects"
  ON public.projects_3d FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

CREATE POLICY "Authenticated admin can update 3d projects"
  ON public.projects_3d FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]))
  WITH CHECK ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

CREATE POLICY "Authenticated admin can delete 3d projects"
  ON public.projects_3d FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid]));

-- 3. storage.objects (buckets: magazines, projects)
DROP POLICY IF EXISTS "Authenticated admin can upload magazine and project files" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated admin can update magazine and project files" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated admin can delete magazine and project files" ON storage.objects;

CREATE POLICY "Authenticated admin can upload magazine and project files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text])
    AND (SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid])
  );

CREATE POLICY "Authenticated admin can update magazine and project files"
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text])
    AND (SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid])
  )
  WITH CHECK (
    bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text])
    AND (SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid])
  );

CREATE POLICY "Authenticated admin can delete magazine and project files"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = ANY (ARRAY['magazines'::text, 'projects'::text])
    AND (SELECT auth.uid()) = ANY (ARRAY['bc959fd6-abd7-44bd-840f-1610e78a9ee6'::uuid, 'dacaf088-53dc-48e1-9728-b8c9cc4cbb5a'::uuid])
  );
```

### B. Rollback SQL (Restores Original `auth.uid() IS NOT NULL` Policies)

```sql
-- Rollback to original authenticated-user RLS policies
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

---

## 3. Legal Policy Details Requiring Business Owner Confirmation

1. **Privacy Policy (`src/pages/DetailPages.tsx`, `src/components/LegalModal.tsx`):**
   - Data retention timeframe for customer inquiry/order details.
2. **Terms & Conditions (`src/pages/DetailPages.tsx`, `src/components/LegalModal.tsx`):**
   - Disclaimer regarding architectural/structural engineering approvals and Vaastu advice.
   - Additional service & liability limitation clauses.
3. **Delivery Policy (`src/pages/DetailPages.tsx`, `src/components/LegalModal.tsx`):**
   - Estimated courier delivery timeframe in business days (e.g., 2–4 working days islandwide).
4. **Refund & Cancellation Policy (`src/pages/DetailPages.tsx`, `src/components/LegalModal.tsx`):**
   - Damaged printed book / compass replacement window and eligibility conditions.
   - Online course & consultation cancellation / rescheduling policy and notice period.
