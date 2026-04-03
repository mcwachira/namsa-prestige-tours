"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Gem, Map, Headphones, Award, Users, Globe, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  glow: string;
}

const FEATURES: Feature[] = [
  {
    icon: Gem,
    title: "Luxury Experience",
    description:
      "Premium accommodations, private guides, and exclusive access to Africa's finest destinations — comfort without compromise.",
    color: "text-amber-500",
    glow: "bg-amber-500/10 group-hover:bg-amber-500/20",
  },
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Comprehensive travel insurance, vetted partners, and 24/7 emergency support on every journey. Travel with total peace of mind.",
    color: "text-emerald-500",
    glow: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
  },
  {
    icon: Map,
    title: "Local Expertise",
    description:
      "Born-and-raised African guides who share authentic stories, hidden gems, and cultural insights you won't find in any guidebook.",
    color: "text-sky-500",
    glow: "bg-sky-500/10 group-hover:bg-sky-500/20",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock concierge service from first enquiry to safe return — we're always one message away, wherever you are.",
    color: "text-violet-500",
    glow: "bg-violet-500/10 group-hover:bg-violet-500/20",
  },
];

const STATS = [
  { icon: Users,  value: "1,200+", label: "Happy Travellers" },
  { icon: Award,  value: "15+",    label: "Years of Excellence" },
  { icon: Globe,  value: "8",      label: "African Countries" },
  { icon: Star,   value: "4.9★",   label: "Average Rating" },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="section-padding bg-muted/40 relative overflow-hidden"
      aria-labelledby="why-choose-heading"
    >
      {/* Decorative blob */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center gap-2 text-primary uppercase tracking-[0.25em] text-xs font-semibold mb-4"
            aria-hidden="true"
          >
            <span className="h-px w-8 bg-primary/40 inline-block" />
            Why Namsa Prestige
            <span className="h-px w-8 bg-primary/40 inline-block" />
          </span>
          <h2
            id="why-choose-heading"
            className="text-3xl md:text-5xl font-heading font-bold"
          >
            Why Choose Us
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Fifteen years of crafting extraordinary African journeys. Here's
            what sets us apart from the rest.
          </p>
        </motion.div>

        {/* Features grid */}
        <ul
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          role="list"
          aria-label="Our advantages"
        >
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.li
                key={feature.title}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="relative bg-card rounded-2xl p-8 border border-border/50 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-black/8 group-hover:border-primary/20">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 mb-6 rounded-2xl ${feature.glow} flex items-center justify-center transition-colors duration-300`}
                    aria-hidden="true"
                  >
                    <Icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {feature.description}
                  </p>
                  {/* Bottom accent line */}
                  <div
                    className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full ${feature.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    aria-hidden="true"
                  />
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-secondary text-secondary-foreground rounded-2xl px-8 py-8"
        >
          <ul
            className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y-2 divide-x-0 md:divide-x md:divide-y-0 divide-secondary-foreground/10"
            role="list"
            aria-label="Our achievements"
          >
            {STATS.map(({ icon: Icon, value, label }) => (
              <li key={label} className="text-center pt-6 md:pt-0 first:pt-0">
                <Icon
                  className="h-6 w-6 text-primary mx-auto mb-2"
                  aria-hidden="true"
                />
                <p className="text-3xl md:text-4xl font-heading font-bold mb-1">
                  {value}
                </p>
                <p className="text-secondary-foreground/60 text-xs font-medium uppercase tracking-wide">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}