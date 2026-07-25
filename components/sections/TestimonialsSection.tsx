"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-secondary text-secondary" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

// Avatar placeholder with initials
function Avatar({ name }: { name: string }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  const colors = [
    "bg-primary", "bg-secondary", "bg-accent",
    "bg-purple-500", "bg-pink-500", "bg-teal-500",
  ];
  const colorIdx = name.charCodeAt(0) % colors.length;
  return (
    <div className={`w-12 h-12 rounded-full ${colors[colorIdx]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
      {initials}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title="What Our Travelers Say"
          subtitle="Real experiences from real customers — see why thousands trust A to Z Travels."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, index) => (
            <AnimatedSection key={t.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative p-6 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Quote mark */}
                <div className="text-6xl text-primary/10 font-serif leading-none mb-2 select-none">"</div>

                {/* Rating */}
                <StarRating rating={t.rating} />

                {/* Review */}
                <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-5 flex-1">
                  {t.review}
                </p>

                {/* Service badge */}
                <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
                  {t.service}
                </span>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <Avatar name={t.name} />
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Overall rating banner */}
        <AnimatedSection delay={0.4}>
          <div className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-primary to-[#1a6ee8] text-white text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={24} className="fill-secondary text-secondary" />
              ))}
            </div>
            <div className="text-4xl font-extrabold mb-1">4.9 / 5.0</div>
            <p className="text-blue-200">Average rating based on 1000+ customer reviews</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
