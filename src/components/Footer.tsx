import ifItBleedsBanner from "@/assets/if-it-bleeds-banner.png";

const Footer = () => {
  const footerLinks = {
    column1: [
      { label: "The Author", href: "#" },
      { label: "News", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Contact", href: "#" }
    ],
    column2: [
      { label: "Newsletter", href: "#" },
      { label: "Miscellaneous", href: "#" },
      { label: "The Dark Tower", href: "#" },
      { label: "All Works", href: "#" }
    ],
    column3: [
      { label: "Upcoming", href: "#" },
      { label: "New Releases", href: "#" },
      { label: "Dollar Babies", href: "#" }
    ]
  };

  return (
    <footer className="mt-24">
      {/* If It Bleeds Banner */}
      <div className="w-full mb-16">
        <img 
          src={ifItBleedsBanner} 
          alt="If It Bleeds - New York Times Bestseller" 
          className="w-full h-auto"
        />
      </div>

      {/* Footer Links Section */}
      <div className="max-w-[1400px] mx-auto px-6 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-16 gap-y-8 mb-12">
          <div className="space-y-3">
            {footerLinks.column1.map((link, index) => (
              <div key={index}>
                <a 
                  href={link.href}
                  className="text-[15px] text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </div>
            ))}
          </div>
          
          <div className="space-y-3">
            {footerLinks.column2.map((link, index) => (
              <div key={index}>
                <a 
                  href={link.href}
                  className="text-[15px] text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </div>
            ))}
          </div>
          
          <div className="space-y-3">
            {footerLinks.column3.map((link, index) => (
              <div key={index}>
                <a 
                  href={link.href}
                  className="text-[15px] text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-[13px] text-muted-foreground">
            © Copyright © 2000 - 2025 Stephen King - All Rights Reserved.
          </p>
          <a 
            href="#"
            className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;