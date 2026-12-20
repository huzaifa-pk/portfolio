"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import Lightbox from "@/components/ui/Lightbox";
import { galleryData } from "@/data/galleryData";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleClose = () => setActiveIndex(null);
  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryData.length) % galleryData.length,
    );
  };
  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryData.length,
    );
  };

  return (
    <section
      aria-label="Photo gallery"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10"
    >
      {/* Header */}
      <div className="text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF2BD6]">
          Moments &amp; Highlights
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-neon-gradient">Gallery</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Snapshots from tech events, welfare initiatives, workshops, and
          campus milestones. Click any frame to inspect it up close.
        </p>
      </div>

      {/* Responsive Masonry Layout */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {galleryData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: (index % 3) * 0.06 }}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open image: ${item.caption}`}
              className="group relative block w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505]"
            >
              <GlowImage
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                rounded="2xl"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                overlay={
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex items-start justify-between gap-2">
                      {item.category ? (
                        <Badge accent="cyan" interactive={false}>
                          {item.category}
                        </Badge>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-snug text-white">
                      {item.caption}
                    </p>
                  </div>
                }
              />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={galleryData}
        activeIndex={activeIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
