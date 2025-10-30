-- Add is_blocked field to profiles table
ALTER TABLE public.profiles
ADD COLUMN is_blocked BOOLEAN DEFAULT false;

-- Add index for faster queries
CREATE INDEX idx_profiles_is_blocked ON public.profiles(is_blocked);

-- Admins can update blocked status
CREATE POLICY "Admins can update blocked status"
ON public.profiles
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));