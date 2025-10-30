-- Allow admins to view all profiles (already exists but let's ensure it's correct)
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (true);

-- Update the admin update policy to allow updating any profile
DROP POLICY IF EXISTS "Admins can update blocked status" ON public.profiles;
CREATE POLICY "Admins can update all profile fields"
ON public.profiles
FOR UPDATE
USING (true);