import React from "react";
import { Link } from "wouter";
import { Phone, MapPin, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <path d="M12 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-tight tracking-tight text-white">Hawassa Specialty</span>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">Dental Clinic</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Your Smile, Our Specialty. Providing world-class, comprehensive dental care in Hawassa, Ethiopia.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/#services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Our Services</a></li>
              <li><a href="/#about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">About the Clinic</a></li>
              <li><a href="/#team" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Our Specialists</a></li>
              <li><a href="/#testimonials" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Patient Reviews</a></li>
              <li><a href="/#book" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Book Appointment</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">Sidama Hawassa<br />Admas Mall</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:0904959697" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">0904959697</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:info@hawassadental.com" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">info@hawassadental.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Hawassa Specialty Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-primary-foreground/60 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-primary-foreground/60 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
