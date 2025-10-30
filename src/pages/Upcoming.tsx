import Header from "@/components/Header";
import Footer from "@/components/Footer";
import runningManPoster from "@/assets/running-man-poster.png";

const Upcoming = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="w-64 pt-12">
            <nav className="space-y-2">
              <a
                href="#"
                className="block text-[15px] text-sidebar-nav-foreground hover:text-sidebar-nav-hover transition-colors py-1"
              >
                Movies
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 pt-12 pb-20">
            {/* Large watermark text */}
            <div className="relative mb-12">
              <h1 className="text-[180px] leading-none font-serif text-muted/20 tracking-tight select-none">
                Upcoming
              </h1>
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
                <h2 className="text-[42px] leading-tight font-serif mb-2">
                  Upcoming Works
                </h2>
                <h3 className="text-[32px] leading-tight font-serif">
                  Movies
                </h3>
              </div>
            </div>

            {/* Movie Section */}
            <div className="flex gap-12 mt-20">
              {/* Movie Poster */}
              <div className="flex-shrink-0">
                <img
                  src={runningManPoster}
                  alt="The Running Man Movie Poster"
                  className="w-[240px] h-auto"
                />
              </div>

              {/* Movie Details */}
              <div className="flex-1">
                <div className="mb-3">
                  <span className="text-[11px] tracking-[0.15em] font-medium text-muted-foreground">
                    MOVIE
                  </span>
                </div>
                <h4 className="text-[32px] leading-tight font-serif mb-4">
                  The Running Man
                </h4>
                <p className="text-[15px] leading-relaxed mb-6 text-destructive font-medium">
                  Release Date: November 14th, 2025
                </p>
                <p className="text-[15px] leading-relaxed mb-4">
                  Get ready to run! Edgar Wright's (Shaun of the Dead, Scott Pilgrim vs. the
                  World) fresh take on Stephen King's pulse-pounding 1982 novel,{" "}
                  <em>The Running Man</em> is headed to theaters on November 14th, 2025!
                </p>
                <p className="text-[15px] leading-relaxed mb-4">
                  Glen Powell stars as the desperate Ben Richards, forced to fight for his life in
                  a brutal reality show where hunters track him down for a chance at life-saving
                  money for his gravely ill daughter. Expect a wildly different ride from the '87
                  film!
                </p>
                <p className="text-[15px] leading-relaxed">
                  The incredible cast also includes Katy O'Brian, Daniel Ezra, Karl Glusman,
                  Josh Brolin, Lee Pace, Jayme Lawson, Michael Cera, Emilia Jones, William H.
                  Macy, David Zayas, Sean Hayes, and Colman Domingo.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Upcoming;
