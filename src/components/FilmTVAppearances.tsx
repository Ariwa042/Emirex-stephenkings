const FilmTVAppearances = () => {
  const appearances = [
    {
      name: "IT CHAPTER TWO",
      type: "Movie",
      role: "Shopkeeper",
      date: "2019"
    },
    {
      name: "MR. MERCEDES",
      episode: "Episode: PEOPLE IN THE RAIN",
      type: "TV Episode",
      role: "Diner Patron",
      date: "2017"
    },
    {
      name: "UNDER THE DOME",
      episode: "Episode: HEADS WILL ROLL",
      type: "TV Episode",
      role: "Diner Patron",
      date: "2014"
    },
    {
      name: "SONS OF ANARCHY",
      episode: "Episode: CAREGIVER",
      type: "TV Episode",
      role: "Richard Bachman (The Cleaner)",
      date: "2010"
    },
    {
      name: "DIARY OF THE DEAD",
      note: "(voice over)",
      type: "Movie",
      role: "Newsreader",
      date: "2007"
    },
    {
      name: "FEVER PITCH",
      note: "(Throwing out the first pitch at a Red Sox game)",
      type: "Movie",
      role: "Himself",
      date: "2005"
    }
  ];

  return (
    <div className="mt-16 mb-12">
      <div className="flex items-baseline gap-4 mb-8">
        <h2 className="text-[42px] font-serif">Film/TV Appearances</h2>
        <button className="text-[13px] text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
          SHOW LIST
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Name</th>
              <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Type</th>
              <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Role</th>
              <th className="text-left py-3 px-4 text-[13px] font-medium text-foreground">Date</th>
            </tr>
          </thead>
          <tbody>
            {appearances.map((appearance, index) => (
              <tr 
                key={index} 
                className={index % 2 === 0 ? "bg-muted/30" : "bg-background"}
              >
                <td className="py-4 px-4 text-[15px]">
                  <div className="font-semibold">{appearance.name}</div>
                  {appearance.episode && (
                    <div className="text-[13px] text-muted-foreground">{appearance.episode}</div>
                  )}
                </td>
                <td className="py-4 px-4 text-[15px]">{appearance.type}</td>
                <td className="py-4 px-4 text-[15px]">
                  <div>{appearance.role}</div>
                  {appearance.note && (
                    <div className="text-[13px] text-muted-foreground">{appearance.note}</div>
                  )}
                </td>
                <td className="py-4 px-4 text-[15px]">{appearance.date}</td>
              </tr>
            ))}
            <tr className="bg-muted/30">
              <td colSpan={4} className="py-4 px-4 text-[15px] text-center">...</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FilmTVAppearances;