import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Plane, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = location === "/";
  const isActiveLink = (path: string) => location === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage ? "bg-background shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Plane className={`w-8 h-8 ${isScrolled || !isHomePage ? "text-primary" : "text-primary-foreground"}`} />
            <span className={`text-2xl font-bold ${isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"}`}>
              Flight Nest
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <Link href="/">
              <a
                className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                  isActiveLink("/") ? "text-primary" : isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
                }`}
                data-testid="link-home"
              >
                Home
              </a>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md flex items-center gap-1 ${
                    isActiveLink("/schengen") || isActiveLink("/other-countries")
                      ? "text-primary"
                      : isScrolled || !isHomePage
                      ? "text-foreground"
                      : "text-primary-foreground"
                  }`}
                  data-testid="dropdown-visa"
                >
                  Visa Services
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/schengen">
                    <a className="cursor-pointer" data-testid="link-schengen">
                      Schengen Countries
                    </a>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/other-countries">
                    <a className="cursor-pointer" data-testid="link-other-countries">
                      Other Countries
                    </a>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/trips">
              <a
                className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                  isActiveLink("/trips") ? "text-primary" : isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
                }`}
                data-testid="link-trips"
              >
                Trips
              </a>
            </Link>

            <Link href="/blog">
              <a
                className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                  isActiveLink("/blog") ? "text-primary" : isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
                }`}
                data-testid="link-blog"
              >
                Blog
              </a>
            </Link>

            <Link href="/faqs">
              <a
                className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                  isActiveLink("/faqs") ? "text-primary" : isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
                }`}
                data-testid="link-faqs"
              >
                FAQs
              </a>
            </Link>

            <Link href="/contact">
              <a
                className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                  isActiveLink("/contact") ? "text-primary" : isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
                }`}
                data-testid="link-contact"
              >
                Contact
              </a>
            </Link>

            <Link href="/contact">
              <Button
                variant="default"
                className="rounded-full"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </Link>
          </div>

          <button
            className={`lg:hidden ${isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border py-4">
            <div className="flex flex-col gap-2">
              <Link href="/">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-home"
                >
                  Home
                </a>
              </Link>
              <Link href="/schengen">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/schengen") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-schengen"
                >
                  Schengen Countries
                </a>
              </Link>
              <Link href="/other-countries">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/other-countries") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-other-countries"
                >
                  Other Countries
                </a>
              </Link>
              <Link href="/trips">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/trips") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-trips"
                >
                  Trips
                </a>
              </Link>
              <Link href="/blog">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/blog") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-blog"
                >
                  Blog
                </a>
              </Link>
              <Link href="/faqs">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/faqs") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-faqs"
                >
                  FAQs
                </a>
              </Link>
              <Link href="/contact">
                <a
                  className={`font-medium text-left px-4 py-2 hover-elevate rounded-md ${
                    isActiveLink("/contact") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-contact"
                >
                  Contact
                </a>
              </Link>
              <Link href="/contact">
                <Button
                  variant="default"
                  className="rounded-full mx-4 mt-2"
                  data-testid="mobile-button-get-started"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}