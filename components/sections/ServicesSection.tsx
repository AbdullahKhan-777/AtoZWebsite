"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SERVICES } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { CONTACT_INFO } from "@/lib/data";

const colorBgs: Record<string, string> = {
  "from-blue-500 to-blue-700": "bg-blue-50 border-blue-100 group-hover:bg-blue-100",
  "from-green-500 to-green-700": "bg-green-50 border-green-100 group-hover:bg-green-100",
  "from-orange-500 to-orange-700": "bg-orange-50 border-orange-100 group-hover:bg-orange-100",
  "from-purple-500 to-purple-700": "bg-purple-50 border-purple-100 group-hover:bg-purple-100",
  "from-red-500 to-red-700": "bg-red-50 border-red-100 group-hover:bg-red-100",
  "from-teal-500 to-teal-700": "bg-teal-50 border-teal-100 group-hover:bg-teal-100",
  "from-indigo-500 to-indigo-700": "bg-indigo-50 border-indigo-100 group-hover:bg-indigo-100",
  "from-yellow-500 to-yellow-700": "bg-yellow-50 border-yellow-100 group-hover:bg-yellow-100",
  "from-emerald-500 to-emerald-700": "bg-emerald-50 border-emerald-100 group-hover:bg-emerald-100",
  "from-pink-500 to-pink-700": "bg-pink-50 border-pink-100 group-hover:bg-pink-100",
};

export default function ServicesSection() {
  const handleBook = () => {
    const el = document.getElementById("contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="Everything You Need for Travel"
          subtitle="From flights to visa assistance — we handle all your travel needs under one roof."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Header */}
                <div className="h-48 relative overflow-hidden bg-gray-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  {/* Icon badge */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-lg text-xl z-10">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
                    {service.description}
                  </p>
                  <motion.button
                    onClick={handleBook}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-2.5 rounded-xl bg-primary/5 border border-primary/20 text-primary text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                  >
                    Book Now →
                  </motion.button>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3}>
          <div className="mt-14 text-center">
            <p className="text-gray-500 mb-4">
              Can&apos;t find what you&apos;re looking for? We offer custom travel solutions!
            </p>
            <a
              href={CONTACT_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white border-2 border-[#25D366] text-[#25D366] font-semibold rounded-full hover:bg-[#25D366] hover:text-white transition-all shadow-lg shadow-green-500/20"
            >
              <Image src="/whatsapp.png" alt="WhatsApp" width={20} height={20} />
              Ask on WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
