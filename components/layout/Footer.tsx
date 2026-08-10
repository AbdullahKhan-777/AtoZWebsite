"use client";

import Image from "next/image";

import { Phone, Mail, MapPin, Clock, Share2, Globe, Send, Play } from "lucide-react";
import { NAV_LINKS, CONTACT_INFO, SERVICES } from "@/lib/data";

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top CTA Band */}
      <div className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-white text-xl font-bold">Ready to Plan Your Trip?</h3>
            <p className="text-blue-200 text-sm mt-1">Contact us today for the best travel deals</p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <a
              href={CONTACT_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#25D366] text-[#25D366] font-semibold rounded-full hover:bg-[#25D366] hover:text-white transition-all"
            >
              <Image src="/whatsapp.png" alt="WhatsApp" width={18} height={18} />
              WhatsApp Now
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-all"
            >
              <Phone size={16} />
              Call Us
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-block mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-white border-2 border-white/20 shadow-lg flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="A to Z Travels Logo"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Your complete travel partner for flights, trains, buses, and hotel bookings. Making travel easy and affordable.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Share2, href: "#", label: "Facebook" },
                { icon: Globe, href: "#", label: "Instagram" },
                { icon: Send, href: "#", label: "Twitter" },
                { icon: Play, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon size={16} className="text-gray-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    <span className="text-secondary text-xs">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, "#services")}
                    className="text-sm text-gray-400 hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    <span className="text-secondary text-xs">›</span>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g,"")}`} className="text-sm text-gray-300 hover:text-white">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Image src="/whatsapp.png" alt="WhatsApp" width={16} height={16} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">WhatsApp</p>
                  <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white">
                    {CONTACT_INFO.whatsapp}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Email</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm text-gray-300 hover:text-white break-all">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Working Hours</p>
                  <p className="text-sm text-gray-300">{CONTACT_INFO.workingHours.everyday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {year} {CONTACT_INFO.businessName}. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://www.aizlux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-white transition-colors"
            >
              www.aizlux.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
