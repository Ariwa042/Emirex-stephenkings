-- Create news articles table
CREATE TABLE public.news_articles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt TEXT,
  published_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  author TEXT DEFAULT 'Stephen King',
  video_id TEXT,
  has_pre_order BOOLEAN DEFAULT false,
  premiere_date TEXT,
  links JSONB,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (no auth required for news)
CREATE POLICY "News articles are viewable by everyone" 
ON public.news_articles 
FOR SELECT 
USING (is_published = true);

-- Create policy for authenticated users to insert
CREATE POLICY "Authenticated users can create news articles" 
ON public.news_articles 
FOR INSERT 
WITH CHECK (auth.role() = 'authenticated');

-- Create policy for authenticated users to update
CREATE POLICY "Authenticated users can update news articles" 
ON public.news_articles 
FOR UPDATE 
USING (auth.role() = 'authenticated');

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_news_articles_updated_at
BEFORE UPDATE ON public.news_articles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better performance
CREATE INDEX idx_news_published_date ON public.news_articles(published_date DESC);
CREATE INDEX idx_news_slug ON public.news_articles(slug);

-- Insert the existing news articles
INSERT INTO public.news_articles (title, slug, content, published_date, video_id, has_pre_order, premiere_date, links) VALUES
('The Running Man Trailer', 'the-running-man-trailer', 'Released today, check out the first trailer for The Running Man, coming to theaters November 7th, 2025.', '2025-07-01 10:18:18', 'KD18ddeFuyM', false, null, null),
('NEVER FLINCH Reader Announced', 'never-flinch-reader-announced', 'We are thrilled to announce that award-winning actress Jessie Mueller will narrate the audiobook edition of Never Flinch, coming on May 27th. Known for her extraordinary talent and ability to bring stories to life, Jessie''s performance promises to immerse fans in this thrilling world of intertwining storylines featuring fan-favorite Holly Gibney and a dynamic new cast of characters. Don''t miss this unforgettable listening experience!', '2025-04-25 12:00:00', 'Xv1eW8TOvw0', true, null, null),
('Stephen Reads from NEVER FLINCH', 'stephen-reads-from-never-flinch', 'Stephen King reads from his new thriller, Never Flinch, and takes readers behind the scenes, explaining his love of Holly and how this new "whodunnit" came to be.', '2025-04-22 15:51:24', 'vRuPUmk04Tw', false, 'CATCH THE PREMIERE ON YOUTUBE ON 4/24/25 AT 4PM EDT', null),
('HANSEL AND GRETEL', 'hansel-and-gretel', 'Hansel and Gretel is a must-have reimagining of the Brothers Grimm fairytale, retold by worldwide bestselling author Stephen King, with artwork by Caldecott Medal–winning creator of Where the Wild Things Are, Maurice Sendak. Sendak''s illustrations were originally created as set and costume designs for the Humperdinck opera of Hansel and Gretel in 1997. This new edition of Hansel and Gretel will be published in the US by HarperCollins Children''s Books and in the United Kingdom by Hodder Children''s Books, part of Hachette Children''s Group, on September 2, 2025.

Hansel and Gretel brings together two creative legends, each unparalleled in their genius and influence shaping the literary landscape for kids and adults alike for more than sixty years. In this book, Stephen King brings his signature voice to the classic fairytale of two brave children lost in an eerie and dangerous forest. Sendak''s hauntingly beautiful illustrations on every page draw readers into the deliciously daring world of Hansel and Gretel. With a personal introduction from Stephen King, this beautiful book has been created in close collaboration with The Maurice Sendak Foundation. This stunning storybook makes the perfect gift for fans of King, Sendak, and Grimm fairytales.', '2025-02-13 08:45:50', null, false, null, '[{"text": "READ THE PRESS RELEASE (PDF)", "url": "#"}, {"text": "PRE-ORDER THE BOOK", "url": "#"}]'::jsonb),
('YOU LIKE IT DARKER is an Audie Award Nominee!', 'you-like-it-darker-audie-award', 'Awards news! The audiobook edition of YOU LIKE IT DARKER from Simon & Schuster has been selected as an Audie Award Nominee in the Short Stories/Collections category!

Learn more about this incredible audiobook, read by award-winning narrator Will Patton with King himself.', '2025-01-22 11:05:08', null, false, null, null),
('Stephen on Spotify', 'stephen-on-spotify', 'FAIRY TALE was one of the most listened to audiobooks on Spotify this year!

YOU LIKE IT DARKER is also featured in Spotify''s Wrapped Audiobook in Best Narration and Best Mystery categories:

Best Mystery Audiobooks of 2024

Best Narration of 2024', '2024-12-06 15:09:38', null, false, null, null),
('THE SHAWSHANK REDEMPTION Standalone Edition', 'shawshank-redemption-standalone', 'Hear the great Frank Muller narrate THE SHAWSHANK REDEMPTION in a brand-new, standalone edition for the first time ever to celebrate the 30th anniversary of the award-winning 1994 film starring Morgan Freeman and Tim Robbins.', '2024-11-01 17:32:15', null, false, null, null),
('Selected Shorts: Celebrating 50 Years of Stephen King', 'selected-shorts-50-years', 'Master storyteller and bestselling author Stephen King burst onto the literary scene in 1974 with the publication of the spine-chilling novel Carrie. On Wednesday, November 13th at the Peter Jay Sharp Theatre in NYC (and available to stream) see actors and admirers pay tribute to the legendary author with readings from his sensational short fiction––and an excerpt from the book that launched an extraordinary writing career. Hosted by Colson Whitehead (Harlem Shuffle) with performances by Liev Schreiber (Ray Donovan) and more.

Please Note:
· Stephen is not traveling and will not be present at the celebration.
· There will not be a book signing at this event.

Please check the Symphony Space website for up-to-date information.

Tickets and Event Details at Symphony Space', '2024-10-25 21:32:20', null, false, null, null),
('YOU LIKE IT DARKER is among this month''s best audiobooks at WaPo', 'you-like-it-darker-wapo', 'The audiobook edition of YOU LIKE IT DARKER read by award-winning narrator Will Patton tops The Washington Post''s new round-up of audiobooks!

Read more at the Washington Post', '2024-10-22 14:22:05', null, false, null, null);