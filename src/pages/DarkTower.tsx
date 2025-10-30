import Header from "@/components/Header";
import heroImage from "@/assets/dark-tower-hero.jpg";
import gunslingerCover from "@/assets/books/gunslinger.png";
import drawingThreeCover from "@/assets/books/drawing-three.png";
import wasteLandsCover from "@/assets/books/waste-lands.png";
import wizardGlassCover from "@/assets/books/wizard-glass.png";
import wolvesCallaCover from "@/assets/books/wolves-calla.png";
import songSusannahCover from "@/assets/books/song-susannah.png";
import darkTowerVIICover from "@/assets/books/dark-tower-vii.png";
import windKeyholeCover from "@/assets/books/wind-keyhole.png";

const DarkTower = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <h1 className="text-[64px] md:text-[96px] font-bold text-white leading-none mb-8 tracking-wide">
            EXPLORE THE WORLD<br />OF THE DARK TOWER
          </h1>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-gradient-to-b from-background to-muted py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-[24px] md:text-[32px] italic text-foreground/90 leading-relaxed">
            THE MAN IN BLACK FLED ACROSS THE DESERT, AND THE GUNSLINGER FOLLOWED.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="bg-muted py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <p className="text-lg">
              The Dark Tower series tells the story of Roland Deschain, Mid-World's last gunslinger, who is traveling southeast across Mid-World's post-apocalyptic landscape, searching for the powerful but elusive magical edifice known as The Dark Tower. Located in the fey region of End-World, amid a sea of singing red roses, the Dark Tower is the nexus point of the time-space continuum. It is the heart of all worlds, but it is also under threat. Someone, or something, is using the evil technology of the Great Old Ones to destroy it.
            </p>
            <p className="text-lg">
              Inspired in equal parts by Robert Browning's poem, "Childe Roland to the Dark Tower Came," J.R.R. Tolkien's Lord of the Rings, and Sergio Leone's spaghetti Western classics, The Dark Tower series is an epic of Arthurian proportions. It is Stephen King's magnum opus, and is the center of his amazing creative universe.
            </p>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* Book 1: The Gunslinger */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={gunslingerCover} alt="The Gunslinger" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER I: THE GUNSLINGER (REVISED)</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">JUNE 2003</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              The Man in Black fled across the desert, and the gunslinger followed. So begins Book I of Stephen King's iconic fantasy series, The Dark Tower. Part sci-fi novel, part futuristic dystopia, part spaghetti Western, and part high fantasy vision, The Gunslinger tells the story of Roland Deschain, Mid-World's last gunslinger, who is tracking an enigmatic magician known only as the man in black. Following his quarry across the demon-infested Mohaine Desert, Roland confronts a mad preacher woman and her murderous flock, holds palaver with a speaking demon, and finally befriends a young boy from our world named Jake Chambers. Jake joins Roland on his quest, but while Roland travels with his young companion Jake, the man in black travels with Roland's soul in his pocket.
            </p>
            <p className="text-foreground/80 leading-relaxed mb-4">
              The 2003 revised edition of The Gunslinger contains the essay <span className="underline">"On Being Nineteen (And a few other things)"</span> by Stephen.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 2: The Drawing of the Three */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={drawingThreeCover} alt="The Drawing of the Three" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER II: THE DRAWING OF THE THREE</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">MAY 1987</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              After his final confrontation with the Man in Black in a remote mountain Golgotha, an exhausted Roland awakes on the beach of the Western Sea and is immediately attacked by a shoreline monster known as a lobstrosity. Roland kills the clawed creature, but not before it bites off two of his fingers and half of one big toe. Fighting off the delirium brought on by the lobstrosity's poison, Roland forces himself along the beach where he discovers three freestanding doorways that lead into our world. The first opens onto New York, 1987, and the mind of a heroin addict called Eddie Dean. The second leads to 1964 and the divided personality of Odetta Holmes/Detta Walker, an African American woman who has lost the bottom half of her legs but gained a second, psychotic self. The third door leads to 1977 and the mind of a psychopath called The Pusher, the very criminal responsible for Odetta's injuries. Roland's task is to make Eddie and Odetta into gunslingers before raging Detta destroys them all, and before the Pusher can continue his bloody killing spree.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 3: The Waste Lands */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={wasteLandsCover} alt="The Waste Lands" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER III: THE WASTE LANDS</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">AUGUST 1991</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Several months have passed, and Roland's two new tet-mates have become proficient gunslingers. Eddie Dean has given up heroin, and Odetta's two selves have joined, becoming the stronger and more balanced personality of Susannah Dean. But while battling The Pusher in 1977 New York, Roland altered ka by saving the life of Jake Chambers, a boy who—in Roland's where and when—has already died. Now Roland and Jake exist in different worlds, but they are joined by the same madness: the paradox of double memories. Roland, Susannah, and Eddie must draw Jake into Mid-World then follow the Path of the Beam all the way to the Dark Tower. But nothing is easy in Mid-World. Along the way our tet stumbles into the ruined city of Lud, and are caught between the warring gangs of the Pubes and the Grays. The only way out of Lud is to wake Blaine the Mono, an insane train that has a passion for riddling, and for suicidal journeys.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 4: Wizard and Glass */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={wizardGlassCover} alt="Wizard and Glass" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER IV: WIZARD AND GLASS</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">NOVEMBER 1997</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Roland, Eddie, Susannah, Jake, and Jake's pet bumbler survive Blaine the Mono's final crash, only to find themselves stranded in an alternate version of Topeka, Kansas, one that has been ravaged by the superflu virus. While following the deserted I-70 toward a distant glass palace, they hear the atonal squalling of a thinny, a place where the fabric of existence has almost entirely worn away. While camping near the edge of the thinny, Roland tells his ka-tet a story about another thinny, one that he encountered when he was little more than a boy. Over the course of one long magical night, Roland transports us to the Mid-World of long-ago and a seaside town called Hambry, where Roland fell in love with a girl named Susan Delgado, and where he and his old tet-mates Alain and Cuthbert battled the forces of John Farson, the harrier who—with a little help from a seeing sphere called Maerlyn's Grapefruit—ignited Mid-World's final war.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 5: Wolves of the Calla */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={wolvesCallaCover} alt="Wolves of the Calla" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER V: WOLVES OF THE CALLA</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">NOVEMBER 2003</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Roland and his tet have just returned to the path of the Beam when they discover that they are being followed by a group of inexperienced trackers. The trackers are from the town of Calla Bryn Sturgis, and they desperately need the help of gunslingers. Once every generation, a band of masked riders known as the Wolves gallop out of the dark land of Thunderclap to steal one half of all the twins born in the Callas. When the children are returned, they are <span className="italic">roont</span>, or mentally and physically ruined. In less than a month, the Wolves will raid again. In exchange for Roland's aid, Father Callahan—a priest originally from our world—offers to give Roland a powerful but evil seeing sphere, a sinister globe called Black Thirteen which he has hidden below the floorboards of his church. Not only must Roland and his tet discover a way to defeat the invincible Wolves, but they must also return to New York so that they can save our world's incarnation of the Dark Tower from the machinations of the evil Sombra Corporation.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 6: Song of Susannah */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={songSusannahCover} alt="Song of Susannah" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER VI: SONG OF SUSANNAH</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">JUNE 2004</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              The Wolves have been defeated, but our tet faces yet another catastrophe. Susannah Dean's body has been usurped by a demon named Mia who wants to use Susannah's mortal form to bear a demon child. Stealing Black Thirteen, Mia has traveled through the Unfound Door to 1999 New York where she plans to give birth to her chap, a child born of two mothers and two fathers who will grow up to be Roland's nemesis. With the help of the time-traveling Manni, Roland and Eddie plan to follow Susannah while Father Callahan and Jake will find Calvin Tower, owner of the vacant lot where a magical rose grows: a rose that must be saved at all costs. But despite our ka-tet's intentions, ka has its own plans. Jake, Callahan, and Jake's bumbler companion are transported to New York to follow Susannah, while Eddie and Roland are tumbled into East Stoneham, Maine, where they are greeted by Eddie's old enemy, the gangster Balazar. But it isn't just bullets that Roland and Eddie must brave. Soon they will meet their maker, in the form of a young author named Stephen King.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 7: The Dark Tower */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={darkTowerVIICover} alt="The Dark Tower VII" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER VII: THE DARK TOWER</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">SEPTEMBER 2004</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              At the outset of the final installment of our saga, Roland's ka-tet is scattered across several different <span className="italic">wheres</span> and <span className="italic">whens</span>. Susannah Dean (still in the clutches of the demon Mia) is in End-World's Fedic Dogan; a chamber of horrors where magic and technology can be merged and where a monstrous half-human child can be brought forth into the world. Eddie Dean and Roland Deschain are in Maine, 1977, searching for the site of otherworldly <span className="italic">walk-in</span> activity, and a possible doorway back to Mid-World. Jake Chambers, Father Callahan, and the bumbler Oy are battling vampires and low men in New York's Dixie Pig Restaurant, circa 1999, a place where long pig is <span className="italic">definitely</span> on the menu. As soon as our tet reunites, they must journey to the headquarters of Thunderclap's Wolves in order to discover exactly <span className="italic">why</span> the Crimson King's minions have been culling the brains of young children for twin-telepathy enzymes. The answer is more horrible than they realized, and bears directly upon Roland's quest to reach the Dark Tower.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>

        {/* Book 8: The Wind Through the Keyhole */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={windKeyholeCover} alt="The Wind Through the Keyhole" className="w-64 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-[28px] font-bold underline">THE DARK TOWER IV S: THE WIND THROUGH THE KEYHOLE</h2>
              <span className="text-muted-foreground whitespace-nowrap ml-4">APRIL 2012</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Although it is officially the eighth book of the Dark Tower saga, Stephen King likes to call The Wind Through the Keyhole book 4.5 of the series, since it takes place after our tet escapes the Green Palace at the end of Wizard and Glass, and before they reach Calla Bryn Sturgis, setting for Wolves of the Calla. The Wind Through the Keyhole is a story within a story within a story. At the outset, Roland and his American tet are traveling toward the River Whye in Mid-World. A great storm, called a Starkblast, is about to blow. While our tet is sheltering from the storm, Roland tells a story about his younger days, when he and his tet-mate Jamie DeCurry were sent to Debaria to investigate reports of a skin-man, a kind of dangerous shape-changer. While trying to comfort a young boy named Bill Streeter—the only survivor of a particularly brutal attack by the skin-man, and Roland's only witness to the crime—Roland recounts yet another story. This time it is a sinister fairytale drawn from the book Magic Tales of Eld. The three stories are woven together by the freezing, howling winds of the Starkblast.
            </p>
            <a href="https://www.simonandschuster.com" className="text-foreground underline hover:text-foreground/70">More at Simon & Schuster</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DarkTower;
