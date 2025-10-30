import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    console.log('Fetching book covers from Stephen King website...');
    
    // Fetch the grid page from Stephen King website
    const response = await fetch('https://stephenking.com/works/grid.html')
    
    if (!response.ok) {
      throw new Error(`Failed to fetch website: ${response.status} ${response.statusText}`)
    }
    
    const html = await response.text()
    console.log('Fetched HTML, length:', html.length);
    
    // Parse the HTML to extract book data with images
    const bookData: Array<{title: string, type: string, date: string, imageUrl: string}> = []
    
    // More flexible regex pattern to match the book entries
    const workPattern = /<a[^>]*class="row work"[^>]*>[\s\S]*?<div class="work-image"[^>]*style="background-image:\s*url\(['"]?([^'")\s]+)['"]?\)[^"]*"[\s\S]*?<p class="works-title">([^<]+)<\/p>[\s\S]*?<p class="works-type">([^<]+)<\/p>[\s\S]*?<p class="works-date">([^<]+)<\/p>[\s\S]*?<\/a>/g
    
    let match
    while ((match = workPattern.exec(html)) !== null) {
      const [, imagePath, title, type, displayDate] = match
      
      // Handle relative URLs that start with '../'
      let imageUrl = imagePath;
      if (imagePath.startsWith('../')) {
        imageUrl = `https://stephenking.com/${imagePath.substring(3)}`;
      } else if (!imagePath.startsWith('http')) {
        imageUrl = `https://stephenking.com${imagePath}`;
      }
      
      bookData.push({
        title: title.trim(),
        type: type.trim(),
        date: displayDate.trim(),
        imageUrl: imageUrl
      })
    }

    console.log(`Parsed ${bookData.length} books from HTML`);
    
    if (bookData.length === 0) {
      console.warn('No books found in HTML, returning empty array');
    } else {
      console.log('Sample book:', bookData[0]);
    }

    return new Response(
      JSON.stringify({ success: true, books: bookData, total: bookData.length }),
      { 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        } 
      }
    )
  } catch (error) {
    console.error('Error in fetch-book-covers function:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        },
        status: 500
      }
    )
  }
})
