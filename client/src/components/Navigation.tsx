import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Moon, Sun } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => scrollToSection("home")}
              className="font-bold text-lg hover-elevate px-3 py-1 rounded-md transition-colors"
              data-testid="button-nav-logo"
            >
              Siddarth
            </button>

            <div className="hidden md:flex items-center gap-1">
              <Button
                variant="ghost"
                onClick={() => scrollToSection("home")}
                data-testid="link-nav-home"
              >
                Home
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("about")}
                data-testid="link-nav-about"
              >
                About
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("projects")}
                data-testid="link-nav-projects"
              >
                Projects
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("contact")}
                data-testid="link-nav-contact"
              >
                Contact
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDark(!isDark)}
                data-testid="button-theme-toggle"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDark(!isDark)}
                data-testid="button-mobile-theme-toggle"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm md:hidden pt-16">
          <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("home")}
              className="w-full max-w-xs"
              data-testid="link-mobile-home"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("about")}
              className="w-full max-w-xs"
              data-testid="link-mobile-about"
            >
              About
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="w-full max-w-xs"
              data-testid="link-mobile-projects"
            >
              Projects
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="w-full max-w-xs"
              data-testid="link-mobile-contact"
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
