import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  display_order: number;
}

const FAQ = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error) throw error;
      setFaqs(data || []);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ["All", ...Array.from(new Set(faqs.map(faq => faq.category).filter(Boolean)))];
  
  const filteredFAQs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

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
                  FAQ
                </h1>
              </div>
              <nav className="space-y-4 relative z-10">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block text-[15px] text-left transition-colors ${
                      selectedCategory === category
                        ? "font-medium text-sidebar-nav-hover"
                        : "text-sidebar-nav-foreground hover:text-sidebar-nav-hover"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-8">
              <h2 className="text-[48px] font-serif mb-4">Frequently Asked Questions</h2>
              <p className="text-[15px] text-muted-foreground">
                Find answers to common questions about Stephen King, his works, and this website.
              </p>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-muted-foreground">Loading FAQs...</div>
              </div>
            ) : filteredFAQs.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-muted-foreground">No FAQs found in this category.</div>
              </div>
            ) : (
              <Accordion type="single" collapsible className="w-full space-y-4">
                {filteredFAQs.map((faq) => (
                  <AccordionItem 
                    key={faq.id} 
                    value={faq.id}
                    className="border border-border rounded-lg px-6 bg-card"
                  >
                    <AccordionTrigger className="text-left text-[18px] font-medium hover:no-underline py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[15px] leading-relaxed pb-6 text-foreground/80">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            {/* Additional Info */}
            <div className="mt-12 p-6 border border-border rounded-lg bg-card">
              <h3 className="text-[20px] font-medium mb-3">Still have questions?</h3>
              <p className="text-[15px] text-muted-foreground mb-4">
                If you cannot find the answer you are looking for, please feel free to contact us.
              </p>
              <a 
                href="/contact" 
                className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
