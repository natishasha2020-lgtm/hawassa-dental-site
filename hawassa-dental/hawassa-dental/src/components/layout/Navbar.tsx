import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/data/services";

export function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b shadow-sm">
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <path d="M12 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-primary leading-tight tracking-tight">Hawassa Specialty</span>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">Dental Clinic</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              className="text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1"
              onClick={() => setServicesOpen((v) => !v)}
              onMouseEnter={() => setServicesOpen(true)}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            {servicesOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-border/50 py-3 z-50"
                onMouseLeave={() => setServicesOpen(false)}
              >
                {SERVICES.map((s) => {
                  const Icon = s.icon;
                  return (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-primary/5 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                        <Icon className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-primary group-hover:text-accent transition-colors leading-tight">{s.title}</p>
                        <p className="text-xs text-muted-foreground leading-tight mt-0.5">{s.tagline}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <a href="/#about" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            About Us
          </a>
          <a href="/#team" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Our Team
          </a>
          <a href="/#testimonials" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Patient Stories
          </a>
        </nav>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 text-primary">
            <Phone className="w-5 h-5 text-accent" />
            <div className="flex flex-col">
              <span className="text-xs font-medium text-muted-foreground uppercase">Call us today</span>
              <a href="tel:0904959697" className="text-sm font-bold">0904959697</a>
            </div>
          </div>
          <Button asChild className="rounded-full shadow-md hover:shadow-lg transition-all" size="lg">
            <a href="/#book">Book Appointment</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-6 space-y-4">
          <div>
            <button
              className="flex items-center justify-between w-full text-sm font-semibold text-primary py-2"
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="mt-2 space-y-1 pl-4">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block py-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <a href="/#about" className="block text-sm font-medium text-foreground py-2">About Us</a>
          <a href="/#team" className="block text-sm font-medium text-foreground py-2">Our Team</a>
          <a href="/#testimonials" className="block text-sm font-medium text-foreground py-2">Patient Stories</a>
          <div className="pt-4 border-t space-y-3">
            <a href="tel:0904959697" className="flex items-center gap-2 text-sm font-bold text-primary">
              <Phone className="w-4 h-4 text-accent" /> 0904959697
            </a>
            <Button asChild className="rounded-full w-full" size="lg">
              <a href="/#book">Book Appointment</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
