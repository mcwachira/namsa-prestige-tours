"use client"
import { motion } from "framer-motion";
import { Search, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import heroImage from "@/assets/hero-safari.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="African savanna at golden hour with elephants"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gold-light uppercase tracking-[0.3em] text-sm mb-6 font-medium"
          >
            Luxury African Experiences
          </motion.p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6">
            Explore Africa with{" "}
            <span className="text-gradient-gold">Namsa Prestige Tours</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light">
            Discover breathtaking safaris, pristine beaches, and rich cultural heritage with our curated luxury tours across Africa.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/tours">
              <Button
                size="lg"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-base h-12"
              >
                Explore Tours
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/40 text-white hover:bg-white/10 px-8 text-base h-12"
              >
                Book Now
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="glass rounded-2xl p-3 flex flex-col md:flex-row items-stretch gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-background/50">
              <Search className="h-5 w-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Where to?"
                className="bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground w-full"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-background/50">
              <Calendar className="h-5 w-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Travel date"
                className="bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground w-full"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-background/50">
              <Users className="h-5 w-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Guests"
                className="bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground w-full"
              />
            </div>
            <Button className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
