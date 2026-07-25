"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Why Thousands Trust A to Z Travels"
          subtitle="We go beyond just booking tickets — we make your entire travel experience smooth, affordable, and stress-free."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative p-6 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Trust Badges */}
        <AnimatedSection delay={0.4}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", label: "Award Winning", sub: "Best Travel Agency" },
              { icon: "⭐", label: "5 Star Rated", sub: "By 1000+ Customers" },
              { icon: "✅", label: "IATA Certified", sub: "Licensed & Trusted" },
              { icon: "🔐", label: "100% Secure", sub: "Safe Payments" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10"
              >
                <span className="text-3xl">{badge.icon}</span>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{badge.label}</div>
                  <div className="text-xs text-gray-500">{badge.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
