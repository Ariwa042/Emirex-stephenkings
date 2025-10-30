import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Rocket, AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SUPPORT_EMAIL, RP_EXCHANGE_RATE } from "@/lib/constants";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const Withdraw = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [rpBalance, setRpBalance] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [showIneligibleWarning, setShowIneligibleWarning] = useState(false);
  const RP_RATE = RP_EXCHANGE_RATE;

  // Bank form state
  const [bankAmount, setBankAmount] = useState("");
  const [accountName, setAccountName] = useState("");
  const [bankName, setBankName] = useState("");
  const [sortCode, setSortCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  // Crypto form state
  const [cryptoAmount, setCryptoAmount] = useState("");
  const [cryptoType, setCryptoType] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  useEffect(() => {
    checkAuthAndBalance();
  }, []);

  const checkAuthAndBalance = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      const { data: portfolio } = await supabase
        .from("portfolios")
        .select("rp_balance")
        .eq("user_id", session.user.id)
        .single();

      if (portfolio) {
        setRpBalance(portfolio.rp_balance);
      }

      // Check if user is blocked
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_blocked")
        .eq("id", session.user.id)
        .single();

      if (profile) {
        setIsBlocked(profile.is_blocked || false);
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  };

  const handleBankWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowIneligibleWarning(true);
  };

  const handleCryptoWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowIneligibleWarning(true);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <Card className="p-12 max-w-md text-center">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <Rocket className="h-24 w-24 text-primary animate-bounce" />
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-8 h-12 bg-gradient-to-t from-orange-500 via-yellow-500 to-transparent rounded-full opacity-75 animate-pulse" />
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">Withdrawal On The Way!</h2>
            <p className="text-muted-foreground mb-6">
              Your withdrawal request has been submitted successfully. 
              Our team will process it shortly.
            </p>
            <Button onClick={() => navigate("/portfolio")} className="w-full">
              Back to Portfolio
            </Button>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container max-w-4xl mx-auto py-8 px-4">
        <div>
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => navigate("/portfolio")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Button>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Withdraw Funds</h1>
            <p className="text-muted-foreground">
              Available Balance: {rpBalance.toFixed(2)} RP (${(rpBalance * RP_RATE).toLocaleString()})
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Exchange Rate: 1 RP = ${RP_RATE.toLocaleString()}
            </p>
          </div>

          {isBlocked && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription className="text-base">
                This account has been suspended due to violating the rules. 
                Kindly reach out to us at <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">{SUPPORT_EMAIL}</a>
              </AlertDescription>
            </Alert>
          )}

          {showIneligibleWarning && (
            <Alert variant="destructive" className="mb-6 border-2">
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

          <Tabs defaultValue="bank" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="bank">Bank Transfer</TabsTrigger>
              <TabsTrigger value="crypto">Crypto Transfer</TabsTrigger>
            </TabsList>

            <TabsContent value="bank">
              <Card className="p-6">
                <form onSubmit={handleBankWithdraw} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bank-amount">Amount (USD)</Label>
                    <Input
                      id="bank-amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={bankAmount}
                      onChange={(e) => setBankAmount(e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      = {(parseFloat(bankAmount || "0") / RP_RATE).toFixed(2)} RP
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="account-name">Account Name</Label>
                    <Input
                      id="account-name"
                      type="text"
                      placeholder="John Doe"
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bank-name">Bank Name</Label>
                    <Input
                      id="bank-name"
                      type="text"
                      placeholder="Bank of America"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sort-code">Sort Code</Label>
                    <Input
                      id="sort-code"
                      type="text"
                      placeholder="12-34-56"
                      value={sortCode}
                      onChange={(e) => setSortCode(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="account-number">Account Number</Label>
                    <Input
                      id="account-number"
                      type="text"
                      placeholder="12345678"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={loading || isBlocked}>
                    {loading ? "Processing..." : "Proceed with Withdrawal"}
                  </Button>
                </form>
              </Card>
            </TabsContent>

            <TabsContent value="crypto">
              <Card className="p-6">
                <form onSubmit={handleCryptoWithdraw} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="crypto-amount">Amount (USD)</Label>
                    <Input
                      id="crypto-amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={cryptoAmount}
                      onChange={(e) => setCryptoAmount(e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      = {(parseFloat(cryptoAmount || "0") / RP_RATE).toFixed(2)} RP
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="crypto-type">Cryptocurrency</Label>
                    <Select value={cryptoType} onValueChange={setCryptoType} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cryptocurrency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                        <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                        <SelectItem value="USDT_ERC20">USDT (ERC-20)</SelectItem>
                        <SelectItem value="USDT_TRC20">USDT (TRC-20)</SelectItem>
                        <SelectItem value="USDT_BEP20">USDT (BEP-20)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="wallet-address">Wallet Address</Label>
                    <Input
                      id="wallet-address"
                      type="text"
                      placeholder="0x..."
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={loading || isBlocked}>
                    {loading ? "Processing..." : "Proceed with Withdrawal"}
                  </Button>
                </form>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Withdraw;
