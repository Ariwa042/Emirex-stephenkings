import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Wallet, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SUPPORT_EMAIL } from "@/lib/constants";

interface Portfolio {
  rp_balance: number;
}

const Portfolio = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [userName, setUserName] = useState("");
  const [showIneligibleWarning, setShowIneligibleWarning] = useState(false);
  const RP_RATE = 1000; // 1 RP = $1000

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      // Fetch user profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", session.user.id)
        .single();

      if (profile) {
        setUserName(profile.full_name || session.user.email || "User");
      }

      // Fetch portfolio
      const { data: portfolioData, error } = await supabase
        .from("portfolios")
        .select("rp_balance")
        .eq("user_id", session.user.id)
        .single();

      if (error) throw error;

      setPortfolio(portfolioData);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  const rpBalance = portfolio?.rp_balance || 0;
  const usdValue = rpBalance * RP_RATE;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Welcome, {userName}</h1>
              <p className="text-muted-foreground">Your Royalty Portfolio</p>
            </div>
            <Button onClick={handleSignOut} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Balance</h2>
                <Wallet className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-3xl font-bold">{rpBalance.toFixed(2)} RP</p>
                  <p className="text-sm text-muted-foreground">Royalty Points</p>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-lg">${usdValue.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">USD Value</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Exchange Rate</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">1 RP</span>
                  <span className="font-semibold">${RP_RATE.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground pt-2">
                  Rate is updated by admin
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            <div className="space-y-3">
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => setShowIneligibleWarning(true)}
              >
                <Wallet className="mr-2 h-5 w-5" />
                Withdraw Funds
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                {rpBalance === 0 
                  ? "Your account will be funded by admin. Please wait for approval."
                  : "Click to withdraw your royalty points"
                }
              </p>
            </div>
          </Card>

          {showIneligibleWarning && (
            <Alert variant="destructive" className="mt-6 border-2">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle className="text-lg font-bold">Not Eligible for Withdrawal</AlertTitle>
              <AlertDescription className="text-base mt-2">
                You are not eligible for withdrawal. Kindly message the email to assist you:{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">
                  {SUPPORT_EMAIL}
                </a>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;