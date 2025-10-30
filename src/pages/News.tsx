import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 10;

const News = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentPage = parseInt(searchParams.get("page") || "1");
  const [sortBy, setSortBy] = useState("published-date");
  const [newsArticles, setNewsArticles] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNewsArticles();
  }, [currentPage, sortBy]);

  const fetchNewsArticles = async () => {
    setIsLoading(true);
    try {
      // Get total count
      const { count } = await supabase
        .from("news_articles")
        .select("*", { count: "exact", head: true })
        .eq("is_published", true);

      if (count) {
        setTotalPages(Math.ceil(count / ITEMS_PER_PAGE));
      }

      // Fetch paginated articles
      const orderBy = sortBy === "title" ? "title" : "published_date";
      const ascending = sortBy === "title";

      const { data, error } = await supabase
        .from("news_articles")
        .select("*")
        .eq("is_published", true)
        .order(orderBy, { ascending })
        .range((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE - 1);

      if (error) throw error;
      setNewsArticles(data || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    navigate(`/news?page=${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? "st" : day === 2 || day === 22 ? "nd" : day === 3 || day === 23 ? "rd" : "th";
    return `${months[date.getMonth()]} ${day}${suffix}, ${date.getFullYear()} ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true })}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-6 py-12">
        <div className="flex gap-8">
          {/* Left Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <div className="sticky top-8">
              <div className="relative mb-8">
                <h1 className="text-[120px] leading-none font-serif text-foreground/5 absolute -top-8 -left-4">
                  News
                </h1>
              </div>
              <nav className="space-y-4 relative z-10">
                <a
                  href="#"
                  className="block text-[15px] font-medium text-sidebar-nav-hover hover:text-foreground transition-colors"
                >
                  News
                </a>
                <a
                  href="#"
                  className="block text-[15px] text-sidebar-nav-foreground hover:text-sidebar-nav-hover transition-colors"
                >
                  Newsletter
                </a>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header with pagination and sort */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-[32px] font-serif mb-2">News</h2>
                <p className="text-sm text-muted-foreground">
                  (Page {currentPage} of {totalPages})
                </p>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="published-date">Published Date</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* News Articles */}
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-muted-foreground">Loading news articles...</div>
              </div>
            ) : newsArticles.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-muted-foreground">No news articles found.</div>
              </div>
            ) : (
              <div className="space-y-12">
                {newsArticles.map((article) => (
                  <article key={article.id} className="border-b border-border pb-12">
                    <h3 className="text-[40px] font-serif mb-4">{article.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">Posted: {formatDate(article.published_date)}</p>
                    <p className="text-[15px] mb-6 leading-relaxed whitespace-pre-line">{article.content}</p>
                    
                    {/* Links section */}
                    {article.links && Array.isArray(article.links) && (
                      <div className="mb-6 space-y-2">
                        {article.links.map((link: any, idx: number) => (
                          <div key={idx}>
                            <a href={link.url} className="text-sm font-medium tracking-wide hover:underline">
                              {link.text}
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Pre-order section */}
                    {article.has_pre_order && (
                      <div className="mb-6">
                        <p className="text-sm font-medium tracking-wide">PRE-ORDER YOUR COPY TODAY</p>
                      </div>
                    )}
                    
                    {/* Premiere date section */}
                    {article.premiere_date && (
                      <div className="mb-6">
                        <p className="text-sm font-medium tracking-wide">{article.premiere_date}</p>
                      </div>
                    )}
                    
                    {/* YouTube Video Embed */}
                    {article.video_id && (
                      <div className="mb-4">
                        <p className="text-sm font-medium mb-3 tracking-wide">
                          {article.has_pre_order ? "WATCH THE ANNOUNCEMENT ON YOUTUBE" : "WATCH ON YOUTUBE"}
                        </p>
                        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                          <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src={`https://www.youtube.com/embed/${article.video_id}`}
                            title={article.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              
              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
              
              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <span className="px-2">...</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(totalPages)}
                  >
                    {totalPages}
                  </Button>
                </>
              )}
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="gap-1"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default News;
