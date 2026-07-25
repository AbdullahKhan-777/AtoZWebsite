"use client";

import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gradient-to-br from-primary via-[#0c4db5] to-[#1a6ee8] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Simple Process"
          title="How It Works"
          subtitle="Booking your travel with us is as easy as 1-2-3-4. We handle the rest!"
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-white/20" style={{ zIndex: 0 }} />

          {HOW_IT_WORKS.map((step, index) => (
            <AnimatedSection key={step.step} delay={index * 0.15} direction="up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center mb-6 shadow-xl">
                  <span className="text-3xl">{step.icon}</span>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center shadow-lg">
                    {step.step}
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 w-full">
                  <h3 className="font-bold text-white text-lg mb-3">{step.title}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.5}>
          <div className="mt-14 text-center">
            <p className="text-blue-100 mb-5 text-lg">Ready to get started? It&apos;s that simple!</p>
            <motion.button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 bg-secondary text-white font-bold text-lg rounded-full shadow-2xl shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all"
            >
              Start Your Journey →
            </motion.button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
