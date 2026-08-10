"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, Clock, MapPin, Send, CheckCircle } from "lucide-react";
import Image from "next/image";
import { CONTACT_INFO } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";

type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const SERVICES_LIST = [
  "Flight Booking",
  "Train Ticket Booking",
  "Bus Ticket Booking",
  "Hotel Booking",
  "Other",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulate form submission
    await new Promise((res) => setTimeout(res, 1200));
    const msg = `Hello A to Z Travels!%0A%0AName: ${data.name}%0APhone: ${data.phone}%0AEmail: ${data.email}%0AService: ${data.service}%0AMessage: ${data.message}`;
    window.open(`https://wa.me/917304846317?text=${msg}`, "_blank");
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactCards = [
    {
      icon: Phone,
      label: "Call Us",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`,
      color: "text-primary bg-primary/10",
    },
    {
      icon: null,
      whatsappImg: true,
      label: "WhatsApp",
      value: CONTACT_INFO.whatsapp,
      href: CONTACT_INFO.whatsappLink,
      color: "text-[#25D366] bg-white border-2 border-[#25D366]",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
      color: "text-purple-600 bg-purple-50",
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Everyday: 10AM–10PM",
      href: "#",
      color: "text-secondary bg-yellow-50",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact Us"
          title="Get In Touch"
          subtitle="Ready to book your trip? Contact us now and our travel experts will assist you immediately."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Cards */}
            {contactCards.map((card, i) => (
              <AnimatedSection key={card.label} delay={i * 0.1} direction="left">
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${card.color}`}>
                    {(card as any).whatsappImg ? (
                      <Image src="/whatsapp.png" alt="WhatsApp" width={24} height={24} />
                    ) : (
                      (() => {
                        const Icon = card.icon as any;
                        return <Icon size={20} />;
                      })()
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-0.5">{card.label}</div>
                    <div className="font-semibold text-gray-900 text-sm group-hover:text-primary transition-colors break-all">
                      {card.value}
                    </div>
                  </div>
                </a>
              </AnimatedSection>
            ))}

            {/* Map Placeholder */}
            <AnimatedSection delay={0.4} direction="left">
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gradient-to-br from-gray-100 to-gray-200 aspect-[4/3] flex flex-col items-center justify-center gap-3">
                <MapPin size={36} className="text-primary opacity-40" />
                <p className="text-gray-400 text-sm font-medium">Google Maps</p>
                <p className="text-gray-400 text-xs">[Embed your location here]</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Form */}
          <AnimatedSection className="lg:col-span-3" delay={0.2} direction="right">
            <div className="bg-[#F8FAFC] rounded-3xl p-5 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Message Sent!</h4>
                  <p className="text-gray-500 text-sm">
                    We&apos;ve opened WhatsApp with your message. Our team will respond shortly!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        {...register("name", { required: "Name is required" })}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                          errors.name ? "border-red-400" : "border-gray-200"
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        {...register("phone", {
                          required: "Phone is required",
                          pattern: { value: /^[0-9+\s-]{8,15}$/, message: "Enter a valid phone number" },
                        })}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                          errors.phone ? "border-red-400" : "border-gray-200"
                        }`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <input
                      {...register("email", {
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
                      })}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                        errors.email ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register("service", { required: "Please select a service" })}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                        errors.service ? "border-red-400" : "border-gray-200"
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message must be at least 10 characters" } })}
                      rows={4}
                      placeholder="Tell us about your travel plans, dates, number of travelers, etc."
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none ${
                        errors.message ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Image src="/whatsapp.png" alt="WhatsApp" width={20} height={20} />
                        Send via WhatsApp
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-gray-400 text-center">
                    Submitting will open WhatsApp with your message pre-filled for instant response.
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
