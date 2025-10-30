import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LogOut } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface User {
  id: string;
  email: string;
  full_name: string;
  rp_balance: number;
  is_blocked: boolean;
}

interface Withdrawal {
  id: string;
  created_at: string;
  amount: number;
  rp_amount: number;
  withdrawal_type: string;
  status: string;
  user_email: string;
  bank_name?: string;
  account_name?: string;
  sort_code?: string;
  account_number?: string;
  crypto_type?: string;
  wallet_address?: string;
}

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [fundAmount, setFundAmount] = useState("");

  useEffect(() => {
    checkAdminAuth();
  }, []);

  const checkAdminAuth = async () => {
    try {
      const isAdminAuthenticated = localStorage.getItem("admin_authenticated");
      
      if (isAdminAuthenticated !== "true") {
        navigate("/admin/auth");
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      await fetchData();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
      navigate("/admin/auth");
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    // Fetch all profiles
    const { data: profilesData, error: profilesError } = await supabase
      .from("profiles")
      .select("id, email, full_name, is_blocked");

    if (profilesError) {
      console.error("Error fetching profiles:", profilesError);
      return;
    }

    // Fetch all portfolios
    const { data: portfoliosData, error: portfoliosError } = await supabase
      .from("portfolios")
      .select("user_id, rp_balance");

    if (portfoliosError) {
      console.error("Error fetching portfolios:", portfoliosError);
      return;
    }

    // Combine the data
    if (profilesData) {
      const formattedUsers = profilesData.map((profile: any) => {
        const portfolio = portfoliosData?.find((p: any) => p.user_id === profile.id);
        return {
          id: profile.id,
          email: profile.email,
          full_name: profile.full_name || "N/A",
          rp_balance: portfolio?.rp_balance || 0,
          is_blocked: profile.is_blocked || false,
        };
      });
      setUsers(formattedUsers);
    }

    // Fetch all withdrawals
    const { data: withdrawalsData, error: withdrawalsError } = await supabase
      .from("withdrawals")
      .select("*")
      .order("created_at", { ascending: false });

    if (withdrawalsError) {
      console.error("Error fetching withdrawals:", withdrawalsError);
      return;
    }

    if (withdrawalsData && profilesData) {
      const formattedWithdrawals = withdrawalsData.map((w: any) => {
        const profile = profilesData.find((p: any) => p.id === w.user_id);
        return {
          ...w,
          user_email: profile?.email || "Unknown",
        };
      });
      setWithdrawals(formattedWithdrawals);
    }
  };

  const handleFundUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const rpAmount = parseFloat(fundAmount);
      
      const { data: currentPortfolio, error: fetchError } = await supabase
        .from("portfolios")
        .select("rp_balance")
        .eq("user_id", selectedUser)
        .single();

      if (fetchError) {
        console.error("Error fetching portfolio:", fetchError);
        throw fetchError;
      }

      const newBalance = (currentPortfolio?.rp_balance || 0) + rpAmount;

      const { error: updateError } = await supabase
        .from("portfolios")
        .update({ rp_balance: newBalance })
        .eq("user_id", selectedUser);

      if (updateError) {
        console.error("Error updating portfolio:", updateError);
        throw updateError;
      }

      toast({
        title: "Success",
        description: `Added ${rpAmount} RP to user's account. New balance: ${newBalance.toFixed(2)} RP`,
      });

      setFundAmount("");
      setSelectedUser("");
      
      // Refresh data to show updated balance
      await fetchData();
    } catch (error: any) {
      console.error("Funding error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateWithdrawal = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("withdrawals")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Withdrawal ${status}`,
      });

      await fetchData();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  };

  const handleToggleBlock = async (userId: string, currentBlockStatus: boolean) => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ is_blocked: !currentBlockStatus })
        .eq("id", userId);

      if (error) throw error;

      toast({
        title: "Success",
        description: `User ${!currentBlockStatus ? "blocked" : "unblocked"} successfully`,
      });

      await fetchData();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  };

  const handleSignOut = async () => {
    localStorage.removeItem("admin_authenticated");
    await supabase.auth.signOut();
    navigate("/admin/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Admin Panel</h1>
              <p className="text-muted-foreground">Manage users and withdrawals</p>
            </div>
            <Button onClick={handleSignOut} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>

          <Tabs defaultValue="users" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
              <TabsTrigger value="blocked">Blocked Users</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Fund User Account</h2>
                <form onSubmit={handleFundUser} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="user-select">Select User</Label>
                    <select
                      id="user-select"
                      className="w-full rounded-md border border-input bg-background px-3 py-2"
                      value={selectedUser}
                      onChange={(e) => setSelectedUser(e.target.value)}
                      required
                    >
                      <option value="">Select a user...</option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.email} - {user.full_name} (Current: {user.rp_balance} RP)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fund-amount">Amount (RP)</Label>
                    <Input
                      id="fund-amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={fundAmount}
                      onChange={(e) => setFundAmount(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" disabled={loading}>
                    Fund Account
                  </Button>
                </form>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">All Users</h2>
                <div className="space-y-3">
                  {users.filter(u => !u.is_blocked).map((user) => (
                    <div key={user.id} className="flex justify-between items-center p-3 border rounded">
                      <div className="flex-1">
                        <p className="font-medium">{user.full_name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-semibold">{user.rp_balance.toFixed(2)} RP</p>
                          <p className="text-sm text-muted-foreground">
                            ${(user.rp_balance * 1000).toLocaleString()}
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleToggleBlock(user.id, user.is_blocked)}
                        >
                          Block
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="blocked" className="space-y-4">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Blocked Users</h2>
                <div className="space-y-3">
                  {users.filter(u => u.is_blocked).length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No blocked users</p>
                  ) : (
                    users.filter(u => u.is_blocked).map((user) => (
                      <div key={user.id} className="flex justify-between items-center p-3 border rounded bg-destructive/10">
                        <div className="flex-1">
                          <p className="font-medium">{user.full_name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <Badge variant="destructive" className="mt-1">Blocked</Badge>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-semibold">{user.rp_balance.toFixed(2)} RP</p>
                            <p className="text-sm text-muted-foreground">
                              ${(user.rp_balance * 1000).toLocaleString()}
                            </p>
                          </div>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleToggleBlock(user.id, user.is_blocked)}
                          >
                            Unblock
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="withdrawals" className="space-y-4">
              {withdrawals.map((withdrawal) => (
                <Card key={withdrawal.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-semibold">{withdrawal.user_email}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(withdrawal.created_at).toLocaleString()}
                      </p>
                    </div>
                    <Badge variant={
                      withdrawal.status === "completed" ? "default" :
                      withdrawal.status === "rejected" ? "destructive" :
                      "secondary"
                    }>
                      {withdrawal.status}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Amount</p>
                      <p className="font-semibold">
                        ${withdrawal.amount.toLocaleString()} ({withdrawal.rp_amount} RP)
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-semibold capitalize">{withdrawal.withdrawal_type}</p>
                    </div>
                  </div>

                  {withdrawal.withdrawal_type === "bank" && (
                    <div className="space-y-2 mb-4 p-3 bg-muted rounded">
                      <p className="text-sm"><strong>Bank:</strong> {withdrawal.bank_name}</p>
                      <p className="text-sm"><strong>Account Name:</strong> {withdrawal.account_name}</p>
                      <p className="text-sm"><strong>Sort Code:</strong> {withdrawal.sort_code}</p>
                      <p className="text-sm"><strong>Account Number:</strong> {withdrawal.account_number}</p>
                    </div>
                  )}

                  {withdrawal.withdrawal_type === "crypto" && (
                    <div className="space-y-2 mb-4 p-3 bg-muted rounded">
                      <p className="text-sm"><strong>Crypto:</strong> {withdrawal.crypto_type}</p>
                      <p className="text-sm"><strong>Wallet:</strong> {withdrawal.wallet_address}</p>
                    </div>
                  )}

                  {withdrawal.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleUpdateWithdrawal(withdrawal.id, "processing")}
                      >
                        Mark Processing
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleUpdateWithdrawal(withdrawal.id, "completed")}
                      >
                        Mark Completed
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleUpdateWithdrawal(withdrawal.id, "rejected")}
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;