DROP POLICY IF EXISTS "public read" ON public.nandi_contracts;
DROP POLICY IF EXISTS "public read" ON public.nandi_contributions;

REVOKE SELECT ON public.nandi_contracts FROM anon;
REVOKE SELECT ON public.nandi_contributions FROM anon;

CREATE POLICY "Nandi contracts readable by invited users"
  ON public.nandi_contracts
  FOR SELECT
  TO authenticated
  USING ((select public.has_nandi_access((select auth.uid()))));

CREATE POLICY "Nandi contributions readable by invited users"
  ON public.nandi_contributions
  FOR SELECT
  TO authenticated
  USING ((select public.has_nandi_access((select auth.uid()))));