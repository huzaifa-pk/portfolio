import Image from "next/image";
import type { ReactNode } from "react";

interface GlowImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  rounded?: "2xl" | "3xl";
  className?: string;
  imageClassName?: string;
  overlay?: ReactNode;
}

/**
 * GLOBAL IMAGE RULE (refined, toned-down glow):
 * Every rectangular image on the site uses GlowImage to guarantee:
 * 1. Rounded corners (`rounded-2xl` or `rounded-3xl`)
 * 2. Subtle cyan/violet neon glow box-shadow
 * 3. Smooth hover glow intensification
 */
export default function GlowImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  sizes,
  rounded = "2xl",
  className = "",
  imageClassName = "",
  overlay,
}: GlowImageProps) {
  const radiusClass = rounded === "3xl" ? "rounded-3xl" : "rounded-2xl";

  return (
    <div
      className={`group/glow relative overflow-hidden border border-white/12 bg-[#0A0A0F] ${radiusClass} shadow-[0_0_14px_rgba(0,240,255,0.13),0_0_26px_rgba(139,92,246,0.10)] transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_20px_rgba(0,240,255,0.24),0_0_38px_rgba(139,92,246,0.18)] ${className}`}
    >
      {fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          className={`object-cover transition-transform duration-500 ease-out group-hover/glow:scale-[1.03] ${imageClassName}`}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width ?? 800}
          height={height ?? 600}
          priority={priority}
          sizes={sizes ?? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className={`block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover/glow:scale-[1.03] ${imageClassName}`}
        />
      )}
      {overlay}
    </div>
  );
}
