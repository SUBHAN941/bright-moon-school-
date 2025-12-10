import React from "react";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ChevronRight,
  Heart,
  ExternalLink,
  Send,
  ArrowUp,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Achievements", href: "#achievements" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    { label: "Academic Programs", href: "#services" },
    { label: "Science Labs", href: "#services" },
    { label: "Sports Facilities", href: "#services" },
    { label: "Arts & Culture", href: "#services" },
    { label: "Career Guidance", href: "#services" },
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, label: "Facebook", href: "#", color: "hover:bg-blue-600" },
    { icon: <Instagram size={18} />, label: "Instagram", href: "#", color: "hover:bg-pink-600" },
    { icon: <Twitter size={18} />, label: "Twitter", href: "#", color: "hover:bg-sky-500" },
    { icon: <Youtube size={18} />, label: "Youtube", href: "#", color: "hover:bg-red-600" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="bg-slate-800 text-white relative overflow-hidden"
      itemScope
      itemType="https://schema.org/School"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-3xl -top-48 -left-48" />
        <div className="absolute w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-3xl -bottom-32 -right-32" />

        {/* Subtle Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Top Accent Line */}
      <div className="h-1 bg-gradient-to-r from-slate-800 via-orange-500 to-slate-800" />

      {/* Newsletter Section */}
      <div className="relative border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center lg:justify-start gap-2">
                <Sparkles className="w-6 h-6 text-orange-500" />
                Stay Updated
              </h3>
              <p className="text-slate-400">
                Subscribe to get latest news and updates about admissions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 w-full sm:w-72"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300">
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl blur-md opacity-50" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap size={26} className="text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-black text-white" itemProp="name">
                  Bright Moon
                </h2>
                <p className="text-xs text-slate-400">Public High School</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Excellence in education since 1990. Nurturing minds, building
              character, and shaping tomorrow's leaders.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center text-slate-400 ${social.color} hover:text-white hover:border-transparent transition-all duration-300`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors duration-300"
                  >
                    <ChevronRight
                      size={14}
                      className="text-slate-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, i) => (
                <li key={i}>
                  <a
                    href={service.href}
                    className="group flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors duration-300"
                  >
                    <ChevronRight
                      size={14}
                      className="text-slate-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300"
                    />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              Contact Info
            </h4>

            <div className="space-y-4">
              {/* Address */}
              <div
                className="flex items-start gap-3 group"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <div className="w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                  <MapPin size={16} className="text-orange-500" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">
                    <span itemProp="streetAddress">Jhand Road, Shadab Mor, Nematabad</span>,{" "}
                    <span itemProp="addressLocality">Faisalabad</span>,{" "}
                    <span itemProp="addressRegion">Punjab</span>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 group">
                <div className="w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                  <Phone size={16} className="text-orange-500" />
                </div>
                <a
                  href="tel:+923001234567"
                  className="text-slate-400 text-sm hover:text-orange-400 transition-colors"
                  itemProp="telephone"
                >
                  +92 300 1234567
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 group">
                <div className="w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                  <Mail size={16} className="text-orange-500" />
                </div>
                <a
                  href="mailto:brightmoon@gmail.com"
                  className="text-slate-400 text-sm hover:text-orange-400 transition-colors"
                  itemProp="email"
                >
                  brightmoon@gmail.com
                </a>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-3 group">
                <div className="w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                  <Clock size={16} className="text-orange-500" />
                </div>
                <p className="text-slate-400 text-sm">
                  Mon - Sat: 8:00 AM - 2:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-slate-400 text-sm">
                © {currentYear} <span className="text-white font-semibold">Bright Moon School</span>. All rights reserved.
              </p>
            </div>

            {/* Quote */}
            <div className="flex items-center gap-2 text-slate-500 text-sm italic">
              <Star className="w-4 h-4 text-orange-500/50 fill-orange-500/50" />
              "Education is the light that guides us to success"
              <Star className="w-4 h-4 text-orange-500/50 fill-orange-500/50" />
            </div>

            {/* Made with & Scroll to Top */}
            <div className="flex items-center gap-4">
              <p className="text-slate-500 text-sm flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Pakistan
              </p>

              {/* Scroll to Top Button */}
              <button
                onClick={scrollToTop}
                className="w-9 h-9 bg-slate-700/50 border border-slate-600/50 rounded-lg flex items-center justify-center text-slate-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
                aria-label="Scroll to top"
              >
                <ArrowUp size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Local Business Schema (helps Google Maps ranking) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "School",
          name: "Bright Moon School",
          description: "Excellence in education since 1990. A leading educational institution in Faisalabad.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jhand Road, Shadab Mor, Nematabad",
            addressLocality: "Faisalabad",
            addressRegion: "Punjab",
            addressCountry: "Pakistan",
          },
          telephone: "+923001234567",
          email: "brightmoon@gmail.com",
          url: "https://bright-moon-school.vercel.app",
          foundingDate: "1990",
          sameAs: [
            "https://www.facebook.com/brightmoonschool",
            "https://www.instagram.com/brightmoonschool",
            "https://maps.google.com/?q=Bright+Moon+School+Faisalabad",
          ],
          openingHours: "Mo-Sa 08:00-14:00",
        })}
      </script>
    </footer>
  );
}

export default Footer;