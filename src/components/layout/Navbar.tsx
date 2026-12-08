import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, Sun, Moon, Menu, X } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

function Navbar() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  const { language, toggleLanguage, isArabic } = useLanguage();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = [
    {
      label: isArabic ? "الرئيسية" : "Home",
      path: "/",
    },
    {
      label: isArabic ? "استكشف الاقتباسات" : "Explore Quotes",
      path: "/quotes",
    },
    {
      label: isArabic ? "التصنيفات" : "Categories",
      path: "/categories",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-heading text-2xl font-bold tracking-tight">
          Daily<span className="text-accent">Quotes</span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <Link to="/quotes" aria-label="Search quotes">
            <Search
              size={19}
              className="text-muted transition-colors hover:text-accent"
            />
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="text-muted transition-colors hover:text-accent"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={toggleLanguage}
            className="border-l border-border pl-5 text-sm font-medium text-muted hover:text-accent"
          >
            {language === "en" ? "AR" : "EN"}
          </button>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {isMobileOpen && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className="text-sm font-medium text-muted hover:text-accent"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center gap-6 border-t border-border pt-5">
              <Link to="/quotes">
                <Search size={19} />
              </Link>

              <button onClick={toggleTheme}>
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <button onClick={toggleLanguage} className="text-sm font-medium">
                {language === "en" ? "AR" : "EN"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
