"use client"
import { motion, useInView } from "framer-motion";
import { Star, Clock, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import  Link  from "next/link";
import dianiImg from "@/assets/destination-diani.jpg";
import maasaiImg from "@/assets/destination-maasai-mara.jpg";
import zanzibarImg from "@/assets/destination-zanzibar.jpg";
import watamuImg from "@/assets/destination-watamu.jpg";

import { useRef } from "react";



const TOURS = [
  {
    id: "maasai-mara-safari",
    title: "Maasai Mara Safari",
    destination: "Maasai Mara, Kenya",
    price: 1200,
    duration: "4 Days",
    rating: 4.9,
    reviews: 128,
    image: maasaiImg,
    category: "Safari",
    categoryColor: "bg-amber-500",
    accent: "from-amber-500/20",
    tag: "Most Popular",
  },
  {
    id: "diani-beach-retreat",
    title: "Diani Beach Retreat",
    destination: "Diani, Kenya",
    price: 850,
    duration: "5 Days",
    rating: 4.8,
    reviews: 94,
    image: dianiImg ,
    category: "Beach",
    categoryColor: "bg-sky-500",
    accent: "from-sky-500/20",
    tag: null,
  },
  {
    id: "zanzibar-cultural-tour",
    title: "Zanzibar Cultural Tour",
    destination: "Zanzibar, Tanzania",
    price: 1500,
    duration: "7 Days",
    rating: 4.9,
    reviews: 211,
    image: zanzibarImg,
    category: "Culture",
    categoryColor: "bg-violet-500",
    accent: "from-violet-500/20",
    tag: "Top Rated",
  },
  {
    id: "watamu-marine-adventure",
    title: "Watamu Marine Adventure",
    destination: "Watamu, Kenya",
    price: 680,
    duration: "3 Days",
    rating: 4.7,
    reviews: 67,
    image: watamuImg,
    category: "Adventure",
    categoryColor: "bg-emerald-500",
    accent: "from-emerald-500/20",
    tag: "Best Value",
  },
];


const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};
 
export function FeaturedTours() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
 
  return (
    <section
      className="section-padding bg-background relative overflow-hidden"
      aria-labelledby="featured-tours-heading"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle, hsl(42 80% 52%) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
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
            Curated Experiences
            <span className="h-px w-8 bg-primary/40 inline-block" />
          </span>
          <h2
            id="featured-tours-heading"
            className="text-3xl md:text-5xl font-heading font-bold"
          >
            Featured Tours
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Hand-selected journeys for those who demand extraordinary —
            every detail considered, every moment unforgettable.
          </p>
        </motion.div>
 
        {/* Tours grid */}
        <ul
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Featured tour packages"
        >
          {TOURS.map((tour, i) => (
            <motion.li
              key={tour.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group"
            >
              <article className="relative bg-card rounded-2xl overflow-hidden border border-border/50 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-black/10 group-hover:border-primary/20">
 
                {/* Tag ribbon */}
                {tour.tag && (
                  <div className="absolute top-3 right-3 z-20">
                    <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      {tour.tag}
                    </span>
                  </div>
                )}
 
                {/* Image */}
                <div className="relative h-52 overflow-hidden shrink-0">
                  <Image
                    src={tour.image}
                    alt={`${tour.title} – scenic view`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${tour.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    aria-hidden="true"
                  />
                  {/* Category chip */}
                  <div
                    className={`absolute top-3 left-3 ${tour.categoryColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm`}
                    aria-label={`Category: ${tour.category}`}
                  >
                    {tour.category}
                  </div>
                </div>
 
                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Rating row */}
                  <div className="flex items-center gap-1.5 mb-2.5" role="img" aria-label={`${tour.rating} out of 5 stars, ${tour.reviews} reviews`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${idx < Math.round(tour.rating) ? "fill-primary text-primary" : "fill-muted text-muted"}`}
                        aria-hidden="true"
                      />
                    ))}
                    <span className="text-xs font-bold text-foreground ml-1">{tour.rating}</span>
                    <span className="text-xs text-muted-foreground">({tour.reviews})</span>
                  </div>
 
                  <h3 className="font-heading font-semibold text-base leading-snug mb-3 text-card-foreground group-hover:text-primary transition-colors duration-200">
                    {tour.title}
                  </h3>
 
                  <div className="flex items-center gap-3 text-muted-foreground text-xs mb-4 flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {tour.destination}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {tour.duration}
                    </span>
                  </div>
 
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/40">
                    <div>
                      <span className="sr-only">Price: </span>
                      <span className="text-xl font-bold text-foreground">
                        ${tour.price.toLocaleString()}
                      </span>
                      <span className="text-xs font-normal text-muted-foreground ml-1">/person</span>
                    </div>
                    <Link
                      href={`/tours/${tour.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`View ${tour.title} tour details`}
                    >
                      View
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
 
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse All Tours
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}