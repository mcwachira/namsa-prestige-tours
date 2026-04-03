"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import dianiImg from "@/assets/destination-diani.jpg";
import maasaiImg from "@/assets/destination-maasai-mara.jpg";
import zanzibarImg from "@/assets/destination-zanzibar.jpg";
import watamuImg from "@/assets/destination-watamu.jpg";

const DESTINATIONS = [
  {
    name: "Maasai Mara",
    slug: "maasai-mara",
    country: "Kenya",
    tours: 12,
    image: maasaiImg,
    description: "Kenya's legendary wildlife reserve — home of the Great Migration.",
    span: "lg:col-span-2 lg:row-span-2",
    imageHeight: "h-80 lg:h-full",
    textSize: "text-2xl md:text-3xl",
  },
  {
    name: "Diani Beach",
    slug: "diani",
    country: "Kenya",
    tours: 8,
    image: dianiImg,
    description: "Award-winning white sand shores on the Indian Ocean.",
    span: "lg:col-span-1",
    imageHeight: "h-52",
    textSize: "text-xl",
  },
  {
    name: "Zanzibar",
    slug: "zanzibar",
    country: "Tanzania",
    tours: 10,
    image: zanzibarImg,
    description: "Spice island culture, coral reefs, and Stone Town.",
    span: "lg:col-span-1",
    imageHeight: "h-52",
    textSize: "text-xl",
  },
  {
    name: "Watamu",
    slug: "watamu",
    country: "Kenya",
    tours: 6,
    image: watamuImg ,
    description: "Marine park & sea turtle paradise.",
    span: "lg:col-span-2",
    imageHeight: "h-52",
    textSize: "text-xl",
  },
];

export function PopularDestinations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="section-padding bg-background"
      aria-labelledby="destinations-heading"
    >
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <span
              className="inline-flex items-center gap-2 text-primary uppercase tracking-[0.25em] text-xs font-semibold mb-4"
              aria-hidden="true"
            >
              <span className="h-px w-8 bg-primary/40 inline-block" />
              Discover Africa
            </span>
            <h2
              id="destinations-heading"
              className="text-3xl md:text-5xl font-heading font-bold"
            >
              Popular Destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all focus-visible:outline-none focus-visible:underline shrink-0"
          >
            See all destinations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Bento grid */}
        <ul
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 lg:h-[560px]"
          role="list"
          aria-label="Popular destinations"
        >
          {DESTINATIONS.map((dest, i) => (
            <motion.li
              key={dest.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group ${dest.span}`}
            >
              <Link
                href={`/destinations/${dest.slug}`}
                className={`relative block rounded-2xl overflow-hidden ${dest.imageHeight} w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2`}
                aria-label={`Explore ${dest.name}, ${dest.country} — ${dest.tours} tours available`}
              >
                {/* Image */}
                <Image
                  src={dest.image}
                  alt={`${dest.name}, ${dest.country}: ${dest.description}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />

                {/* Gradient */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/90"
                  aria-hidden="true"
                />

                {/* Tours badge */}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {dest.tours} tours
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
                    <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                    {dest.country}
                  </div>
                  <h3
                    className={`font-heading font-bold text-white leading-tight mb-1 ${dest.textSize}`}
                  >
                    {dest.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {dest.description}
                  </p>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}