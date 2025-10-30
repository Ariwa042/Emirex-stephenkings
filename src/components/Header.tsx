import { Search, User, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const Header = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [rpBalance, setRpBalance] = useState<number | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
      
      if (session) {
        fetchBalance(session.user.id);
      }
    };
    
    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
      if (session) {
        fetchBalance(session.user.id);
      } else {
        setRpBalance(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchBalance = async (userId: string) => {
    try {
      const { data } = await supabase
        .from("portfolios")
        .select("rp_balance")
        .eq("user_id", userId)
        .single();
      
      if (data) {
        setRpBalance(data.rp_balance);
      }
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  const navItems = [
    "WORKS",
    "UPCOMING",
    "THE AUTHOR",
    "NEWS",
    "FAQ",
    "THE DARK TOWER",
  ];

  return (
    <header className="border-b border-border bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col cursor-pointer" onClick={() => navigate("/")}>
            <span className="text-[11px] tracking-[0.3em] font-light">STEPHEN</span>
            <span className="text-[32px] leading-none font-serif tracking-tight">KING</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (item === "THE AUTHOR") {
                    if (isAuthenticated) {
                      navigate("/author");
                    } else {
                      navigate("/auth");
                    }
                  } else if (item === "UPCOMING") {
                    navigate("/upcoming");
                  } else if (item === "WORKS") {
                    navigate("/works");
                  } else if (item === "NEWS") {
                    navigate("/news");
                  } else if (item === "FAQ") {
                    navigate("/faq");
                  } else if (item === "THE DARK TOWER") {
                    navigate("/dark-tower");
                  }
                }}
                className={`text-[11px] tracking-[0.15em] font-medium transition-colors hover:text-foreground/70 cursor-pointer ${
                  item === "THE AUTHOR" || item === "UPCOMING" || item === "WORKS" || item === "NEWS" || item === "FAQ"
                    ? "bg-nav-background text-nav-foreground px-4 py-2"
                    : "text-foreground"
                }`}
              >
                {item}
              </a>
            ))}
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Search className="h-4 w-4" />
            </Button>
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/portfolio")}
                className="ml-2 min-w-[140px]"
              >
                <Wallet className="h-4 w-4 mr-2" />
                {rpBalance !== null ? `${rpBalance.toFixed(2)} RP` : "Portfolio"}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/auth")}
                className="ml-2"
              >
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
