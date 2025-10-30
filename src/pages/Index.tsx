import Header from "@/components/Header";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-3xl">
          <div className="mb-8">
            <span className="text-[11px] tracking-[0.3em] font-light block mb-2">WELCOME TO</span>
            <h1 className="text-[72px] leading-none font-serif tracking-tight mb-4">STEPHEN KING</h1>
            <p className="text-[18px] text-muted-foreground">
              Official Royalty Portal
            </p>
          </div>
          <p className="text-[15px] text-foreground/80 mb-8 leading-relaxed">
            Please register or login to access your portfolio and explore exclusive author content.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
