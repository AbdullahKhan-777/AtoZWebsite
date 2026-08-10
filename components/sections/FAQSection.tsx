"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { FAQ_ITEMS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { CONTACT_INFO } from "@/lib/data";

function FAQItem({ question, answer, isOpen, onClick }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`rounded-2xl border transition-all duration-300 ${
        isOpen ? "border-primary/30 bg-primary/5 shadow-md" : "border-gray-100 bg-white hover:border-primary/20"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className={`font-semibold text-sm sm:text-base transition-colors ${isOpen ? "text-primary" : "text-gray-900"}`}>
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className={isOpen ? "text-primary" : "text-gray-400"} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-primary/10 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about booking travel with A to Z Travels."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.04}>
              <FAQItem
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </AnimatedSection>
          ))}
        </div>

        {/* Still have questions */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 p-8 rounded-2xl bg-white border border-gray-100 text-center shadow-sm">
            <div className="text-4xl mb-3">🤔</div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Still have questions?</h3>
            <p className="text-gray-500 text-sm mb-5">
              Our team is ready to help. Reach out via WhatsApp for the fastest response.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-[#25D366] text-[#25D366] font-semibold rounded-full hover:bg-[#25D366] hover:text-white transition-all text-sm"
              >
                <Image src="/whatsapp.png" alt="WhatsApp" width={18} height={18} />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-white transition-all text-sm"
              >
                📧 Send Email
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
