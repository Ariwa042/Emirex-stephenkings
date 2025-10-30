-- Create FAQ table
CREATE TABLE public.faqs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  display_order INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "FAQs are viewable by everyone" 
ON public.faqs 
FOR SELECT 
USING (is_published = true);

-- Create policy for authenticated users to manage FAQs
CREATE POLICY "Authenticated users can manage FAQs" 
ON public.faqs 
FOR ALL 
USING (auth.role() = 'authenticated');

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_faqs_updated_at
BEFORE UPDATE ON public.faqs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better performance
CREATE INDEX idx_faqs_category ON public.faqs(category);
CREATE INDEX idx_faqs_order ON public.faqs(display_order);

-- Insert sample FAQs (you can replace these with your own)
INSERT INTO public.faqs (question, answer, category, display_order) VALUES
('How do I contact Stephen King?', 'Stephen King does not accept unsolicited manuscripts or story ideas. All inquiries should be directed through official channels via the contact page.', 'General', 1),
('Where can I buy Stephen King books?', 'Stephen King books are available at major bookstores, online retailers like Amazon, and local independent bookstores. Many titles are also available as audiobooks and e-books.', 'Books', 2),
('Are there any upcoming Stephen King releases?', 'Please check the Upcoming page for information about new releases and publications.', 'Books', 3),
('How can I get a book signed?', 'Stephen King occasionally does book signings at select events. Announcements are posted on this website and social media channels.', 'Events', 4);