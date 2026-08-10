"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { CONTACT_INFO } from "@/lib/data";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ─── Background Image (Responsive) ─── */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 639px)" srcSet="/hero-bg-mobile.png" />
          <img
            src="/hero-bg.jpg"
            alt="A to Z Travels hero background"
            className="w-full h-full object-cover object-center"
          />
        </picture>
      </div>

      {/* ─── Gradient overlay — keeps text readable over any photo ─── */}
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-br from-[#0A3D91]/60 via-[#0c4db5]/50 to-[#1a6ee8]/40" />

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], rotate: [20, 0, 20] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-white/5 blur-2xl"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-16 sm:py-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm"
        >
          <span className="text-secondary">✈</span>
          India&apos;s Trusted Travel Partner
          <span className="text-secondary">✈</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-2xl"
        >
          Your Complete
          <span className="block text-secondary drop-shadow-lg">
            Travel Booking Partner
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-white font-medium max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow-lg"
        >
          Flights • Trains • Buses • Hotels
          <br className="hidden sm:block" />
          Your One-Stop Travel Booking Partner in India
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10 sm:mb-14 w-full max-w-sm sm:max-w-none mx-auto"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleScroll("#contact")}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-bold text-lg rounded-full shadow-2xl shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all"
          >
            📋 Book Now
          </motion.button>
          <motion.a
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all"
            style={{ background: "#ffffff", color: "#25D366", border: "2px solid #25D366", boxShadow: "0 10px 40px rgba(37,211,102,0.25)" }}
          >
            <Image src="/whatsapp.png" alt="WhatsApp" width={28} height={28} style={{ display: "block" }} />
            WhatsApp Now
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-2xl mx-auto"
        >
          {[
            { value: "5000+", label: "Happy Travelers" },
            { value: "10+", label: "Years Experience" },
            { value: "50+", label: "Destinations" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
            >
              <div className="text-2xl font-extrabold text-secondary">{stat.value}</div>
              <div className="text-xs text-blue-200 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={() => handleScroll("#services")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white flex flex-col items-center gap-1 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.button>
    </section>
  );
}
