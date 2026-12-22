"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

interface GlowImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  overlay?: ReactNode;
}

const DARK_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOCIgaGVpZ2h0PSI4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMxODE4MUIiLz48L3N2Zz4=";

export default function GlowImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  sizes,
  className = "",
  imageClassName = "",
  overlay,
}: GlowImageProps) {
  const isDataUri = src.startsWith("data:");
  const isSvg = src.endsWith(".svg") || isDataUri;
  const [loaded, setLoaded] = useState(isSvg);

  const revealClass = loaded
    ? "opacity-100 scale-100"
    : "opacity-0 scale-[1.03]";

  return (
    <div
      className={`group/img glass-hover-ring relative overflow-hidden rounded-[12px] border border-[var(--glass-2-border)] bg-white/[0.03] transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-hover)] ${className}`}
    >
      {isDataUri ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={`block ${
            fill ? "h-full w-full" : "h-auto w-full"
          } object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.02] ${imageClassName}`}
        />
      ) : fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          placeholder={isSvg ? "empty" : "blur"}
          blurDataURL={isSvg ? undefined : DARK_BLUR_DATA_URL}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.02] ${revealClass} ${imageClassName}`}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width ?? 800}
          height={height ?? 600}
          priority={priority}
          sizes={
            sizes ?? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          placeholder={isSvg ? "empty" : "blur"}
          blurDataURL={isSvg ? undefined : DARK_BLUR_DATA_URL}
          onLoad={() => setLoaded(true)}
          className={`block h-auto w-full object-cover transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.02] ${revealClass} ${imageClassName}`}
        />
      )}
      {overlay}
    </div>
  );
}
