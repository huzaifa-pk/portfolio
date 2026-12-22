"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Maximize2 } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";
import { galleryData } from "@/data/galleryData";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox"));

interface GalleryProps {
  active?: boolean;
}

export default function Gallery({ active = true }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active && activeIndex !== null) {
      setActiveIndex(null);
    }
  }, [active, activeIndex]);

  const handleClose = () => setActiveIndex(null);
  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryData.length) % galleryData.length,
    );
  };
  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryData.length,
    );
  };

  return (
    <section aria-label="Photo gallery" className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Moments & Highlights"
        title="Gallery"
        description="Snapshots from tech events, welfare initiatives, workshops, and campus milestones. Select any frame to inspect it."
      />

      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {galleryData.map((item, itemIndex) => (
          <div
            key={item.id}
            className="card-enter break-inside-avoid"
            style={{ animationDelay: `${Math.min(itemIndex, 5) * 40}ms` }}
          >
            <button
              type="button"
              data-cursor="open"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(itemIndex);
              }}
              aria-label={`Open image: ${item.caption}`}
              className="group relative block w-full rounded-[12px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <GlowImage
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                overlay={
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex items-start justify-between gap-2">
                      {item.category ? (
                        <Badge accent="cyan">{item.category}</Badge>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/85 text-[var(--text-primary)]">
                        <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-snug text-[var(--text-primary)]">
                      {item.caption}
                    </p>
                  </div>
                }
              />
            </button>
          </div>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={galleryData}
          activeIndex={activeIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
          returnFocusTo={triggerRef.current}
        />
      )}
    </section>
  );
}
