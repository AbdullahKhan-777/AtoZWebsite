"use client";

import AnimatedSection from "./AnimatedSection";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {badge && (
        <AnimatedSection delay={0}>
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
            {badge}
          </span>
        </AnimatedSection>
      )}
      <AnimatedSection delay={0.1}>
        <h2
          className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
            light ? "text-white" : "text-gray-900"
          }`}
        >
          {title}
        </h2>
      </AnimatedSection>
      {subtitle && (
        <AnimatedSection delay={0.2}>
          <p
            className={`mt-4 text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${
              light ? "text-blue-100" : "text-gray-500"
            }`}
          >
            {subtitle}
          </p>
        </AnimatedSection>
      )}
      <AnimatedSection delay={0.25}>
        <div
          className={`mt-5 h-1 w-16 rounded-full bg-secondary ${
            centered ? "mx-auto" : ""
          }`}
        />
      </AnimatedSection>
    </div>
  );
}
