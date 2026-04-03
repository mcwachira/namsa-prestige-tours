"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    location: "London, UK",
    initials: "SJ",
    color: "bg-amber-500",
    rating: 5,
    tour: "Maasai Mara Safari",
    text: "An absolutely magical experience! The Maasai Mara safari exceeded all expectations. Our guide was incredibly knowledgeable and the luxury camp was breathtaking. A trip we will treasure forever.",
  },
  {
    name: "Michael Chen",
    location: "New York, USA",
    initials: "MC",
    color: "bg-sky-500",
    rating: 5,
    tour: "Zanzibar Cultural Tour",
    text: "Namsa Prestige made our honeymoon in Zanzibar truly unforgettable. Every detail was perfectly planned — from the spice farm tour to the private sunset dhow cruise. We can't wait to book our next trip!",
  },
  {
    name: "Amara Okafor",
    location: "Lagos, Nigeria",
    initials: "AO",
    color: "bg-emerald-500",
    rating: 5,
    tour: "East Africa Cultural Tour",
    text: "The cultural tour through East Africa was transformative. Authentic experiences, wonderful hosts, and memories that will last a lifetime. The team thought of absolutely everything.",
  },
  {
    name: "Emma Rodriguez",
    location: "Barcelona, Spain",
    initials: "ER",
    color: "bg-violet-500",
    rating: 5,
    tour: "Diani Beach Retreat",
    text: "From the moment we landed, everything was taken care of. The team's attention to detail and genuine warmth made this the best trip we've ever taken. Already planning our return!",
  },
];

const INTERVAL = 5500;

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent(idx);
    setProgress(0);
  }, []);

  const next = useCallback(() => {
    go((current + 1) % TESTIMONIALS.length, 1);
  }, [current, go]);

  const prev = useCallback(() => {
    go((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1);
  }, [current, go]);

  // Auto-advance with progress bar
  useEffect(() => {
    if (paused) {
      setProgress(0);
      return;
    }
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / INTERVAL) * 100, 100);
      setProgress(pct);
      if (pct >= 100) next();
    };
    progressRef.current = setInterval(tick, 50);
    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [paused, next, current]);

  const t = TESTIMONIALS[current];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <section
      className="section-padding bg-muted/40 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Large decorative quote */}
      <div
        className="absolute top-12 left-1/2 -translate-x-1/2 text-[200px] font-heading font-bold text-primary/5 leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        "
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-flex items-center gap-2 text-primary uppercase tracking-[0.25em] text-xs font-semibold mb-4"
            aria-hidden="true"
          >
            <span className="h-px w-8 bg-primary/40 inline-block" />
            Testimonials
            <span className="h-px w-8 bg-primary/40 inline-block" />
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-5xl font-heading font-bold"
          >
            What Our Travellers Say
          </h2>
        </motion.div>

        {/* Carousel */}
        <div
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Screen reader live region */}
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            Testimonial {current + 1} of {TESTIMONIALS.length}: {t.name} from {t.location} says: {t.text}
          </div>

          {/* Card */}
          <div className="relative bg-card rounded-3xl border border-border/50 shadow-sm overflow-hidden">
            {/* Progress bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-border/40" aria-hidden="true">
              <div
                className="h-full bg-primary transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial ${current + 1} of ${TESTIMONIALS.length}`}
                className="p-8 md:p-12"
              >
                {/* Tour label */}
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {t.tour}
                </div>

                {/* Quote text */}
                <blockquote className="mb-8">
                  <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </blockquote>

                {/* Author row */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </div>
                  <cite className="not-italic flex-1">
                    <p className="font-heading font-semibold text-base">{t.name}</p>
                    <p className="text-muted-foreground text-sm">{t.location}</p>
                  </cite>
                  {/* Stars */}
                  <div
                    className="flex gap-0.5"
                    role="img"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < t.rating ? "fill-primary text-primary" : "fill-muted text-muted"}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6 px-2">
            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border-2 border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Dots */}
            <div role="tablist" aria-label="Select testimonial" className="flex gap-2.5 items-center">
              {TESTIMONIALS.map((testimonial, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial from ${testimonial.name}`}
                  onClick={() => go(i, i > current ? 1 : -1)}
                  className={`rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
                    i === current
                      ? "w-6 h-2.5 bg-primary"
                      : "w-2.5 h-2.5 bg-border hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border-2 border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}