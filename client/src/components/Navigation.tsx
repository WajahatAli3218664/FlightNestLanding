import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Plane } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Plane className={`w-8 h-8 ${isScrolled ? "text-primary" : "text-primary-foreground"}`} />
            <span className={`text-2xl font-bold ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}>
              Flight Nest
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("services")}
              className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("destinations")}
              className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
              data-testid="link-destinations"
            >
              Destinations
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
              data-testid="link-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
              data-testid="link-contact"
            >
              Contact
            </button>
            <Button
              variant="default"
              className="rounded-full"
              data-testid="button-get-started"
              onClick={() => scrollToSection("cta")}
            >
              Get Started
            </Button>
          </div>

          <button
            className={`md:hidden ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border py-4">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-foreground font-medium text-left px-4 py-2 hover-elevate rounded-md"
                data-testid="mobile-link-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("destinations")}
                className="text-foreground font-medium text-left px-4 py-2 hover-elevate rounded-md"
                data-testid="mobile-link-destinations"
              >
                Destinations
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground font-medium text-left px-4 py-2 hover-elevate rounded-md"
                data-testid="mobile-link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground font-medium text-left px-4 py-2 hover-elevate rounded-md"
                data-testid="mobile-link-contact"
              >
                Contact
              </button>
              <Button
                variant="default"
                className="rounded-full mx-4"
                data-testid="mobile-button-get-started"
                onClick={() => scrollToSection("cta")}
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}