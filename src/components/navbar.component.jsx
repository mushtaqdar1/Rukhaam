import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react"; // Import ChevronDown for the dropdown icon
import kcetlogodark from "../assets/kcetlogodark.png";
import kcetlogolight from "../assets/kcetlogolight.png";

const cn = (...classes) => classes.filter(Boolean).join(" ");

// Department Data (Centralized source for both navigation and slugs)
const departmentData = [
  { name: "Computer Science & Engineering" },
  { name: "Artificial Intelligence & ML" },
  { name: "information And Technology" },
  { name: "Electronics & Communication" },
  { name: "Mechanical Engineering" },
  { name: "Civil Engineering" },
];

// Utility to create a URL-safe slug
const createSlug = (name) => {
  return name.toLowerCase().replace(/ & /g, "-and-").replace(/ /g, "-");
};

// Centralized nav config
const navItems = [
  { name: "Home", to: "/#home", type: "scroll" },
  { name: "About", to: "/#About", type: "scroll" },
  {
    name: "Departments",
    type: "dropdown", 
    children: departmentData.map((dept) => ({
      name: dept.name,
      to: `/department/${createSlug(dept.name)}`,
      state: { departmentName: dept.name },
    })),
  },
  { name: "Branches", to: "/#branches", type: "scroll" },
  { name: "Our-Team", to: "/#ourteam", type: "scroll" },
  { name: "Facilities", to: "/#facilities", type: "scroll" },
  { name: "Register", to: "/register", type: "route" },
  { name: "Contact", to: "/#contact", type: "scroll" },
];


// --- LINK COMPONENT ---
const NavLink = ({ item, onNavigate }) => {
  const common = {
    className:
      "text-foreground/80 hover:text-primary transition-colors duration-300",
    onClick: onNavigate,
  };
  return item.type === "scroll" ? (
    <HashLink to={item.to} smooth {...common}>
      {item.name}
    </HashLink>
  ) : (
    <Link to={item.to} {...common}>
      {item.name}
    </Link>
  );
};

// --- DEPARTMENT DROPDOWN COMPONENT (Click-based) ---
const DepartmentDropdown = ({ item, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Close dropdown when navigating or clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        event.target.closest(".department-dropdown-container") === null
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
    onNavigate(); // Close mobile menu if applicable (passed from Navbar)
  };

  return (
    <div className="relative department-dropdown-container">
      {/* Dropdown Trigger */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls="department-menu"
        className="flex items-center text-foreground/80 hover:text-primary transition-colors duration-300"
      >
        {item.name}
        <ChevronDown
          className={cn(
            "w-4 h-4 ml-1 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Content */}
      <div
        id="department-menu"
        className={cn(
          "absolute top-full left-1/2 -translate-x-1/2 mt-3 p-2 w-max min-w-[250px]",
          "bg-card border border-border rounded-lg shadow-xl transition-all duration-300 z-50",
          // Visibility classes changed to use 'isOpen' state
          isOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none translate-y-1"
        )}
      >
        {item.children.map((child) => (
          <Link
            key={child.name}
            to={child.to}
            state={child.state}
            onClick={handleLinkClick}
            className="block px-3 py-2 text-sm text-foreground/80 rounded-md hover:bg-border/50 hover:text-primary transition-colors duration-200 whitespace-nowrap"
          >
            {child.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

// --- NAVBAR ---
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  // State for mobile department accordion
  const [mobileDeptOpen, setMobileDeptOpen] = useState(false);

  // Track theme for logo swap
  useEffect(() => {
    const syncDark = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    syncDark();
    const obs = new MutationObserver(syncDark);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  // Scroll shadow/background
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    const { style } = document.body;
    const prev = style.overflow;
    style.overflow = menuOpen ? "hidden" : "";
    return () => {
      style.overflow = prev;
    };
  }, [menuOpen]);

  // Reset mobile dropdown state when the main menu closes
  useEffect(() => {
    if (!menuOpen) {
      setMobileDeptOpen(false);
    }
  }, [menuOpen]);

  const logoSrc = useMemo(
    () => (isDark ? kcetlogodark : kcetlogolight),
    [isDark]
  );
  const closeMenu = () => setMenuOpen(false);

  // Utility function to render a nav item, handling dropdowns
  const renderNavItem = (item) => {
    if (item.type === "dropdown") {
      return (
        <DepartmentDropdown
          key={item.name}
          item={item}
          onNavigate={closeMenu}
        />
      );
    }
    return <NavLink key={item.name} item={item} onNavigate={closeMenu} />;
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "py-3 bg-background/80 backdrop-blur-md shadow-sm"
            : "py-5"
        )}
      >
        <div className="container flex items-center justify-between">
          <HashLink
            to="/#home"
            smooth
            className="text-xl font-bold text-primary flex items-center"
          >
            <span className="relative z-10 h-10 flex items-center">
              <img
                src={logoSrc}
                alt="KCET Logo"
                draggable={false}
                className="h-10 w-auto select-none"
              />
            </span>
          </HashLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {navItems.map(renderNavItem)}
          </div>

          {/* Mobile toggle button */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 mx-7 text-foreground z-[10001]"
            aria-label={menuOpen ? "close-menu" : "open-menu"}
          >
            {menuOpen ? <X size={28} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[9999] md:hidden transition-opacity duration-300",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />

        <button
          onClick={closeMenu}
          className="absolute top-5 right-12 p-2 text-foreground z-[10001]"
          aria-label="close-menu"
        >
          <X size={32} />
        </button>

        <nav className="relative h-full w-full flex flex-col items-center justify-center">
          <div className="flex flex-col gap-8 text-2xl text-center">
            {navItems.map((item) => (
              <div key={item.name}>
                {/* Mobile Dropdown Logic (Accordion) */}
                {item.type === "dropdown" ? (
                  <>
                    {/* Toggle Button */}
                    <button
                      onClick={() => setMobileDeptOpen((v) => !v)}
                      className="text-primary font-bold mb-2 flex items-center justify-center w-full focus:outline-none"
                    >
                      {item.name}
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 ml-2 transition-transform duration-300",
                          mobileDeptOpen ? "rotate-180" : "rotate-0"
                        )}
                      />
                    </button>

                    {/* Collapsible Content */}
                    <div
                      className={cn(
                        "flex flex-col gap-2 text-xl overflow-hidden transition-all duration-300 ease-in-out",
                        mobileDeptOpen ? "max-h-96 mt-2" : "max-h-0"
                      )}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.to}
                          state={child.state}
                          onClick={closeMenu} // Closes the entire mobile menu after navigating
                          className="text-foreground/80 hover:text-primary transition-colors duration-300 text-base"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink item={item} onNavigate={closeMenu} />
                )}
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* <ThemeToggle /> */}
    </>
  );
};