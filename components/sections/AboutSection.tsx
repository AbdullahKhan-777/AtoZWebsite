"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

const pillars = [
  { icon: "🎯", title: "Our Mission", desc: "To make travel accessible, affordable, and hassle-free for every Indian traveler — whether traveling for leisure, business, pilgrimage, or education." },
  { icon: "💎", title: "Our Commitment", desc: "We are committed to providing honest pricing, transparent communication, and dedicated support from your first inquiry to safe arrival." },
  { icon: "❤️", title: "Customer First", desc: "Every decision we make is guided by one principle — what is best for our customer. Your satisfaction is our ultimate measure of success." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image Placeholder */}
          <AnimatedSection direction="left">
            <div className="relative">
              {/* Main Image Placeholder */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-[#1a6ee8] aspect-[4/3] flex items-center justify-center shadow-2xl">
                <div className="text-center text-white p-8">
                  <div className="text-7xl mb-4">✈️</div>
                  <p className="text-xl font-bold opacity-80">A to Z Travels Team</p>
                  <p className="text-sm opacity-60 mt-1">[Replace with actual team photo]</p>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-secondary/20" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-100 hidden sm:block"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-xl sm:text-2xl">🏆</div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">10+ Years</div>
                    <div className="text-xs text-gray-500">of Excellence</div>
                  </div>
                </div>
              </motion.div>

              {/* Another floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-100 hidden sm:block"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center text-xl sm:text-2xl">😊</div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">5000+</div>
                    <div className="text-xs text-gray-500">Happy Travelers</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right — Content */}
          <div>
            <AnimatedSection delay={0.1}>
              <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                About Us
              </span>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-2">
                Your Trusted Partner
              </h2>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight mb-6">
                in Every Journey
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong className="text-gray-900">A to Z Travels</strong> is a full-service travel agency based in India, dedicated to making travel simple, affordable, and enjoyable for everyone. We handle everything from flight bookings to visa processing, hotel reservations, and pilgrimage packages.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                With over a decade of experience and thousands of satisfied customers, we have built a reputation for reliability, transparency, and exceptional customer service. Our team of travel experts works tirelessly to ensure every trip goes perfectly.
              </p>
            </AnimatedSection>

            {/* Pillars */}
            <div className="space-y-4">
              {pillars.map((p, i) => (
                <AnimatedSection key={p.title} delay={0.25 + i * 0.1}>
                  <div className="flex gap-4 p-4 rounded-xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all">
                    <div className="text-3xl flex-shrink-0">{p.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{p.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
