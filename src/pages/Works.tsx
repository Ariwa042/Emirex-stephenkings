import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WorksFilterSidebar } from "@/components/WorksFilterSidebar";
import { WorkItemModal } from "@/components/WorkItemModal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Grid3x3, List, Menu, X } from "lucide-react";

// Import book cover images
import salemsLot from "@/assets/books/salems-lot-1.png";
import everythingsEventual from "@/assets/books/everythings-eventual.png";
import book112263 from "@/assets/books/11-22-63.png";
import fullDarkNoStars from "@/assets/books/full-dark-no-stars.png";
import panHorrorStories from "@/assets/books/pan-horror-stories.png";
import salemsLotIllustrated from "@/assets/books/salems-lot-illustrated.png";
import fullDarkNoStars2 from "@/assets/books/full-dark-no-stars-2.png";
import salemsLotCarrie from "@/assets/books/salems-lot-carrie.png";
import secretWindows from "@/assets/books/secret-windows.png";
import tinHouse from "@/assets/books/tin-house.png";
import justAfterSunset from "@/assets/books/just-after-sunset.png";
import fantasyConvention from "@/assets/books/fantasy-convention.png";
import faceInCrowd from "@/assets/books/face-in-crowd.png";
import deathStephenKing from "@/assets/books/death-stephen-king.png";
import skeletonCrew from "@/assets/books/skeleton-crew.png";
import bagOfBones from "@/assets/books/bag-of-bones.png";
import bazaarBadDreams from "@/assets/books/bazaar-bad-dreams.png";
import bachmanBooks from "@/assets/books/bachman-books.png";
import arborHouseTreasury from "@/assets/books/arbor-house-treasury.png";
import arborHouseNecropolis from "@/assets/books/arbor-house-necropolis.png";

interface Work {
  title: string;
  type: string;
  date: string;
  imageUrl?: string;
  year?: number;
  adaptation?: string[];
}

const worksData: Work[] = [
  { title: "'Salem's Lot", type: "Novel", date: "October 17th, 1975", year: 1975, adaptation: ["film", "television"], imageUrl: salemsLot },
  { title: "11/22/63", type: "Novel", date: "November 8th, 2011", year: 2011, adaptation: ["television"], imageUrl: book112263 },
  { title: "1408", type: "Short Story", date: "March 2002", year: 2002, adaptation: ["film"], imageUrl: salemsLotIllustrated },
  { title: "1922", type: "Short Story", date: "November 2010", year: 2010, adaptation: ["film"], imageUrl: fullDarkNoStars2 },
  { title: "Apt Pupil", type: "Novella", date: "August 27th, 1982", year: 1982, adaptation: ["film"], imageUrl: salemsLotCarrie },
  { title: "Bag of Bones", type: "Novel", date: "September 22nd, 1998", year: 1998, adaptation: ["television"], imageUrl: bagOfBones },
  { title: "The Bazaar of Bad Dreams", type: "Story Collection", date: "November 2015", year: 2015, imageUrl: bazaarBadDreams },
  { title: "Big Driver", type: "Short Story", date: "November 2010", year: 2010, adaptation: ["television"], imageUrl: faceInCrowd },
  { title: "Billy Summers", type: "Novel", date: "August 3rd, 2021", year: 2021, imageUrl: deathStephenKing },
  { title: "Black House", type: "Novel", date: "September 15th, 2001", year: 2001, imageUrl: fantasyConvention },
  { title: "Blaze", type: "Bachman Novel", date: "December 2006", year: 2006, imageUrl: tinHouse },
  { title: "Blockade Billy", type: "Novella", date: "April 20th, 2010", year: 2010, imageUrl: arborHouseTreasury },
  { title: "The Body", type: "Novella", date: "August 27th, 1982", year: 1982, adaptation: ["film"], imageUrl: arborHouseNecropolis },
  { title: "Carrie", type: "Novel", date: "April 5th, 1974", year: 1974, adaptation: ["film", "stage"], imageUrl: salemsLotCarrie },
  { title: "Cell", type: "Novel", date: "January 24th, 2006", year: 2006, adaptation: ["film"], imageUrl: secretWindows },
  { title: "Christine", type: "Novel", date: "April 29th, 1983", year: 1983, adaptation: ["film"], imageUrl: tinHouse },
  { title: "The Colorado Kid", type: "Novel", date: "October 2005", year: 2005, imageUrl: justAfterSunset },
  { title: "Cujo", type: "Novel", date: "September 8th, 1981", year: 1981, adaptation: ["film"], imageUrl: fantasyConvention },
  { title: "Cycle of the Werewolf", type: "Novel", date: "April 1985", year: 1985, adaptation: ["film"], imageUrl: faceInCrowd },
  { title: "Danse Macabre", type: "Nonfiction", date: "December 1980", year: 1980, imageUrl: deathStephenKing },
  { title: "The Dark Half", type: "Novel", date: "November 1989", year: 1989, adaptation: ["film"], imageUrl: skeletonCrew },
  { title: "The Dark Tower", type: "Novel", date: "September 2004", year: 2004, adaptation: ["film"], imageUrl: bagOfBones },
  { title: "The Dead Zone", type: "Novel", date: "August 1979", year: 1979, adaptation: ["film", "television"], imageUrl: bazaarBadDreams },
  { title: "Desperation", type: "Novel", date: "September 24th, 1996", year: 1996, adaptation: ["television"], imageUrl: bachmanBooks },
  { title: "Different Seasons", type: "Story Collection", date: "August 1982", year: 1982, imageUrl: arborHouseTreasury },
  { title: "Doctor Sleep", type: "Novel", date: "September 24th, 2013", year: 2013, adaptation: ["film"], imageUrl: arborHouseNecropolis },
  { title: "Dolores Claiborne", type: "Novel", date: "November 1993", year: 1993, adaptation: ["film"], imageUrl: salemsLot },
  { title: "Dreamcatcher", type: "Novel", date: "February 20th, 2001", year: 2001, adaptation: ["film"], imageUrl: everythingsEventual },
  { title: "Duma Key", type: "Novel", date: "January 22nd, 2008", year: 2008, imageUrl: book112263 },
  { title: "Elevation", type: "Novella", date: "October 30th, 2018", year: 2018, imageUrl: fullDarkNoStars },
  { title: "End of Watch", type: "Novel", date: "June 7th, 2016", year: 2016, imageUrl: panHorrorStories },
  { title: "Everything's Eventual", type: "Story Collection", date: "March 2002", year: 2002, imageUrl: everythingsEventual },
  { title: "The Eyes of the Dragon", type: "Novel", date: "February 1987", year: 1987, imageUrl: salemsLotIllustrated },
  { title: "Fairy Tale", type: "Novel", date: "September 6th, 2022", year: 2022, imageUrl: fullDarkNoStars2 },
  { title: "Faithful", type: "Nonfiction", date: "September 2005", year: 2005, imageUrl: secretWindows },
  { title: "Finders Keepers", type: "Novel", date: "June 2nd, 2015", year: 2015, imageUrl: tinHouse },
  { title: "Firestarter", type: "Novel", date: "September 29th, 1980", year: 1980, adaptation: ["film"], imageUrl: justAfterSunset },
  { title: "Four Past Midnight", type: "Story Collection", date: "September 1990", year: 1990, imageUrl: fantasyConvention },
  { title: "From A Buick 8", type: "Novel", date: "September 24th, 2002", year: 2002, imageUrl: faceInCrowd },
  { title: "Full Dark, No Stars", type: "Story Collection", date: "November 2010", year: 2010, imageUrl: fullDarkNoStars },
  { title: "Gerald's Game", type: "Novel", date: "May 1992", year: 1992, adaptation: ["film"], imageUrl: deathStephenKing },
  { title: "The Girl Who Loved Tom Gordon", type: "Novel", date: "April 1999", year: 1999, imageUrl: skeletonCrew },
  { title: "The Green Mile", type: "Novel", date: "October 2000", year: 2000, adaptation: ["film"], imageUrl: bagOfBones },
  { title: "Gwendy's Button Box", type: "Novella", date: "May 16th, 2017", year: 2017, imageUrl: bazaarBadDreams },
  { title: "Gwendy's Final Task", type: "Novel", date: "February 15th, 2022", year: 2022, imageUrl: bachmanBooks },
  { title: "Hearts in Atlantis", type: "Story Collection", date: "September 1999", year: 1999, adaptation: ["film"], imageUrl: arborHouseTreasury },
  { title: "Holly", type: "Novel", date: "September 5th, 2023", year: 2023, imageUrl: arborHouseNecropolis },
  { title: "If It Bleeds", type: "Story Collection", date: "April 21st, 2020", year: 2020, imageUrl: salemsLot },
  { title: "Insomnia", type: "Novel", date: "September 15th, 1994", year: 1994, imageUrl: everythingsEventual },
  { title: "It", type: "Novel", date: "September 15th, 1986", year: 1986, adaptation: ["film", "television"], imageUrl: book112263 },
  { title: "Joyland", type: "Novel", date: "June 4th, 2013", year: 2013, imageUrl: fullDarkNoStars },
  { title: "Later", type: "Novel", date: "March 2nd, 2021", year: 2021, imageUrl: panHorrorStories },
  { title: "Lisey's Story", type: "Novel", date: "October 24th, 2006", year: 2006, adaptation: ["television"], imageUrl: salemsLotIllustrated },
  { title: "The Long Walk", type: "Bachman Novel", date: "July 1979", year: 1979, imageUrl: bachmanBooks },
  { title: "Misery", type: "Novel", date: "June 8th, 1987", year: 1987, adaptation: ["film", "stage"], imageUrl: fullDarkNoStars2 },
  { title: "Mr. Mercedes", type: "Novel", date: "June 3rd, 2014", year: 2014, adaptation: ["television"], imageUrl: salemsLotCarrie },
  { title: "Needful Things", type: "Novel", date: "October 21st, 1991", year: 1991, adaptation: ["film"], imageUrl: secretWindows },
  { title: "Night Shift", type: "Story Collection", date: "February 1978", year: 1978, imageUrl: panHorrorStories },
  { title: "Nightmares & Dreamscapes", type: "Story Collection", date: "October 1993", year: 1993, imageUrl: tinHouse },
  { title: "On Writing", type: "Nonfiction", date: "October 3rd, 2000", year: 2000, imageUrl: justAfterSunset },
  { title: "Pet Sematary", type: "Novel", date: "November 14th, 1983", year: 1983, adaptation: ["film"], imageUrl: fantasyConvention },
  { title: "Revival", type: "Novel", date: "November 11th, 2014", year: 2014, imageUrl: faceInCrowd },
  { title: "Roadwork", type: "Bachman Novel", date: "March 1981", year: 1981, imageUrl: deathStephenKing },
  { title: "Rose Madder", type: "Novel", date: "June 2nd, 1995", year: 1995, imageUrl: skeletonCrew },
  { title: "The Running Man", type: "Bachman Novel", date: "May 1982", year: 1982, adaptation: ["film"], imageUrl: bagOfBones },
  { title: "The Shining", type: "Novel", date: "January 28th, 1977", year: 1977, adaptation: ["film", "television", "stage"], imageUrl: bazaarBadDreams },
  { title: "Skeleton Crew", type: "Story Collection", date: "June 1985", year: 1985, imageUrl: skeletonCrew },
  { title: "The Stand", type: "Novel", date: "October 3rd, 1978", year: 1978, adaptation: ["film", "television"], imageUrl: bachmanBooks },
  { title: "The Talisman", type: "Novel", date: "November 8th, 1984", year: 1984, imageUrl: arborHouseTreasury },
  { title: "Thinner", type: "Bachman Novel", date: "November 19th, 1984", year: 1984, adaptation: ["film"], imageUrl: arborHouseNecropolis },
  { title: "The Tommyknockers", type: "Novel", date: "November 10th, 1987", year: 1987, adaptation: ["television"], imageUrl: salemsLot },
  { title: "Under the Dome", type: "Novel", date: "November 10th, 2009", year: 2009, adaptation: ["television"], imageUrl: everythingsEventual },
  { title: "UR", type: "Novella", date: "February 12th, 2009", year: 2009, imageUrl: book112263 },
];

const Works = () => {
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");
  const [sortBy, setSortBy] = useState<"title-asc" | "title-desc" | "date-new" | "date-old">("title-asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [yearRange, setYearRange] = useState<[number, number]>([1960, 2025]);
  const [selectedAdaptations, setSelectedAdaptations] = useState<string[]>([]);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter and sort works
  const filteredAndSortedWorks = useMemo(() => {
    let filtered = [...worksData];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(work =>
        work.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(work => selectedTypes.includes(work.type));
    }

    // Year filter
    if (yearRange) {
      filtered = filtered.filter(work => {
        if (!work.year) return false;
        return work.year >= yearRange[0] && work.year <= yearRange[1];
      });
    }

    // Adaptation filter
    if (selectedAdaptations.length > 0) {
      filtered = filtered.filter(work => {
        if (!work.adaptation) return false;
        return selectedAdaptations.some(adapt => work.adaptation?.includes(adapt));
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "date-new":
          return (b.year || 0) - (a.year || 0);
        case "date-old":
          return (a.year || 0) - (b.year || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedTypes, yearRange, selectedAdaptations, sortBy]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedTypes([]);
    setYearRange([1960, 2025]);
    setSelectedAdaptations([]);
  };

  const handleWorkClick = (work: Work) => {
    setSelectedWork(work);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex w-full">
        {/* Mobile Sidebar Toggle */}
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden fixed top-20 left-4 z-50"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>

        {/* Sidebar - Hidden on mobile, shown on desktop */}
        <div className={`${isSidebarOpen ? 'fixed inset-0 z-40 lg:relative' : 'hidden'} lg:block`}>
          {isSidebarOpen && (
            <div 
              className="absolute inset-0 bg-black/50 lg:hidden" 
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
          <div className="relative lg:sticky lg:top-0">
            <WorksFilterSidebar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedTypes={selectedTypes}
              onTypeChange={setSelectedTypes}
              yearRange={yearRange}
              onYearRangeChange={setYearRange}
              selectedAdaptations={selectedAdaptations}
              onAdaptationChange={setSelectedAdaptations}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl lg:text-6xl font-serif mb-2">Works</h1>
            <p className="text-muted-foreground">
              Showing {filteredAndSortedWorks.length} of {worksData.length} works
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 border border-border rounded-md bg-background text-sm"
              >
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
                <option value="date-new">Newest First</option>
                <option value="date-old">Oldest First</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* List View */}
          {viewMode === "list" && (
            <div className="border border-border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedWorks.map((work, index) => (
                    <TableRow 
                      key={index}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleWorkClick(work)}
                    >
                      <TableCell className="font-medium">{work.title}</TableCell>
                      <TableCell>{work.type}</TableCell>
                      <TableCell>{work.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filteredAndSortedWorks.map((work, index) => (
                <div
                  key={index}
                  className="group cursor-pointer transition-transform hover:scale-105"
                  onClick={() => handleWorkClick(work)}
                >
                  <div className="relative aspect-[2/3] mb-3 overflow-hidden rounded-lg bg-muted/30 border border-border shadow-md">
                    {work.imageUrl ? (
                      <img
                        src={work.imageUrl}
                        alt={`${work.title} cover`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = `https://via.placeholder.com/300x450/333333/ffffff?text=${encodeURIComponent(work.title)}`;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm p-4 text-center">
                        <div>
                          <p className="font-medium mb-1 text-xs">{work.title}</p>
                          <p className="text-[10px]">No Cover Available</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-medium leading-tight mb-1 line-clamp-2">
                    {work.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{work.type}</p>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {filteredAndSortedWorks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No works found matching your filters.</p>
              <Button onClick={handleClearFilters} className="mt-4">
                Clear Filters
              </Button>
            </div>
          )}
        </main>
      </div>

      {/* Modal */}
      <WorkItemModal
        work={selectedWork}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default Works;
