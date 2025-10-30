const Sidebar = () => {
  const sidebarItems = [
    "About the Author",
    "Press Biography",
    "Photo Gallery",
    "Film/TV Appearances",
    "Awards",
  ];

  return (
    <aside className="w-64 pt-12">
      <nav className="space-y-2">
        {sidebarItems.map((item, index) => (
          <a
            key={index}
            href="#"
            className="block text-[15px] text-sidebar-nav-foreground hover:text-sidebar-nav-hover transition-colors py-1"
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
