-- Update portfolios policies to allow admin operations
DROP POLICY IF EXISTS "Admins can update portfolios" ON public.portfolios;
DROP POLICY IF EXISTS "Admins can view all portfolios" ON public.portfolios;

-- Allow all authenticated users to view all portfolios (admin will be authenticated)
CREATE POLICY "Authenticated users can view all portfolios"
ON public.portfolios
FOR SELECT
TO authenticated
USING (true);

-- Allow all authenticated users to update portfolios (admin will be authenticated)
CREATE POLICY "Authenticated users can update portfolios"
ON public.portfolios
FOR UPDATE
TO authenticated
USING (true);

-- Keep the user policy for their own portfolio
-- (Users can view their own portfolio policy already exists)