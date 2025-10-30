const Awards = () => {
  const alexAwards = [
    {
      category: "Fiction",
      work: "Just After Sunset",
      status: "Winner",
      year: "2009"
    }
  ];

  const audioPublishersAwards = [
    {
      category: "Audie Award: Fiction, Unabridged",
      work: "The Talisman by Stephen King and Peter Straub. Narrated by Frank Muller.",
      status: "Winner",
      year: "2002"
    },
    {
      category: "Audie Award: Fiction",
      work: "Duma Key. Narrated by John Slattery.",
      status: "Winner",
      year: "2009"
    },
    {
      category: "Audie Award: Fiction",
      work: "Doctor Sleep. Narrated by Will Patton.",
      status: "Winner",
      year: "2014"
    },
    {
      category: "Audie Award: Thriller/Suspense",
      work: "The Institute (Narrated by Santino Fontana)",
      status: "Winner",
      year: "2020"
    }
  ];

  return (
    <div className="mt-16 mb-12">
      <div className="flex items-baseline gap-4 mb-8">
        <h2 className="text-[42px] font-serif">Awards & Nominations</h2>
        <button className="text-[13px] text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
          SHOW LIST
        </button>
      </div>

      {/* Alex Awards */}
      <div className="mb-12">
        <h3 className="text-[28px] font-serif mb-6">Alex Awards</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Award Category</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Work</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Status</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Year</th>
              </tr>
            </thead>
            <tbody>
              {alexAwards.map((award, index) => (
                <tr 
                  key={index} 
                  className={index % 2 === 0 ? "bg-muted/30" : "bg-background"}
                >
                  <td className="py-4 px-4 text-[15px]">{award.category}</td>
                  <td className="py-4 px-4 text-[15px]">{award.work}</td>
                  <td className="py-4 px-4 text-[15px]">{award.status}</td>
                  <td className="py-4 px-4 text-[15px]">{award.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* American Audio Publishers Association */}
      <div className="mb-12">
        <h3 className="text-[28px] font-serif mb-6">American Audio Publishers Association</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Award Category</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Work</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Status</th>
                <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Year</th>
              </tr>
            </thead>
            <tbody>
              {audioPublishersAwards.map((award, index) => (
                <tr 
                  key={index} 
                  className={index % 2 === 0 ? "bg-muted/30" : "bg-background"}
                >
                  <td className="py-4 px-4 text-[15px]">{award.category}</td>
                  <td className="py-4 px-4 text-[15px]">{award.work}</td>
                  <td className="py-4 px-4 text-[15px]">{award.status}</td>
                  <td className="py-4 px-4 text-[15px]">{award.year}</td>
                </tr>
              ))}
              <tr className="bg-muted/30">
                <td colSpan={4} className="py-4 px-4 text-[15px] text-center">...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Awards;