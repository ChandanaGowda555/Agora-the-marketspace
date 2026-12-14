import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** Both logo.png and text.png are 612×408 (1.5:1) */
const BRAND_ASPECT = 612 / 408;

type LogoSize = "sm" | "md" | "lg" | "xl" | "nav";

interface LogoProps {
  layout?: "horizontal" | "stacked" | "icon" | "text";
  size?: LogoSize;
  /** Master icon height in px — wordmark scales up from this */
  iconHeight?: number;
  /** Optional wordmark height override */
  textHeight?: number;
  className?: string;
}

/** Wordmark renders larger than the mark for better readability */
const TEXT_SCALE = 2.00;

const SIZE_PRESETS: Record<LogoSize, { height: number; gap: string }> = {
  sm: { height: 40, gap: "gap-2.5" },
  md: { height: 48, gap: "gap-3" },
  lg: { height: 56, gap: "gap-3.5" },
  xl: { height: 64, gap: "gap-4" },
  nav: { height: 64, gap: "gap-4" },
};

function BrandImage({
  src,
  alt,
  height,
}: {
  src: string;
  alt: string;
  height: number;
}) {
  const width = Math.round(height * BRAND_ASPECT);

  return (
    <div
      style={{ width, height }}
      className="relative flex-shrink-0"
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain object-center"
        priority
        sizes={`${width}px`}
      />
    </div>
  );
}

export function AgoraLogo({
  layout = "horizontal",
  size,
  iconHeight,
  textHeight,
  className,
}: LogoProps) {
  const preset = size ? SIZE_PRESETS[size] : null;
  const iconH = iconHeight ?? preset?.height ?? 46;
  const textH = textHeight ?? Math.round(iconH * TEXT_SCALE);
  const gapClass = preset?.gap ?? "gap-3";

  const Icon = (
    <BrandImage src="/logo.png" alt="Agora mark" height={iconH} />
  );

  const Text = (
    <BrandImage src="/text.png" alt="Agora Marketspace" height={textH} />
  );

  if (layout === "icon") {
    return (
      <div className={cn("inline-flex items-center justify-center", className)}>
        {Icon}
      </div>
    );
  }

  if (layout === "text") {
    return (
      <div className={cn("inline-flex items-center", className)}>
        {Text}
      </div>
    );
  }

  if (layout === "stacked") {
    return (
      <div className={cn("flex flex-col items-center gap-3", className)}>
        {Icon}
        {Text}
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center", gapClass, className)}>
      {Icon}
      {Text}
    </div>
  );
}
