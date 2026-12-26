import React from "react";
import Image from "next/image";

interface StackNovaLogoProps {
  variant?: "horizontal" | "full" | "mark";
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Renders the official uploaded StackNova logo with calibrated transparent
 * light-mode and dark-mode PNG assets switched purely via CSS so there is
 * zero hydration flash when toggling or loading themes.
 */
export function StackNovaLogo({
  variant = "horizontal",
  size = "md",
  showTagline = false,
  priority = false,
  className = "",
}: StackNovaLogoProps) {
  if (variant === "full") {
    const widthClass =
      size === "sm"
        ? "w-36"
        : size === "lg"
        ? "w-64 sm:w-72"
        : size === "xl"
        ? "w-72 sm:w-80 lg:w-[360px]"
        : "w-48";

    return (
      <span className={`inline-flex flex-col items-center ${className}`}>
        <Image
          src="/images/stacknova-logo-light.png"
          alt="StackNova Digital Solutions"
          width={1010}
          height={736}
          priority={priority}
          className={`block h-auto ${widthClass} dark:hidden`}
        />
        <Image
          src="/images/stacknova-logo-dark.png"
          alt="StackNova Digital Solutions"
          width={1010}
          height={736}
          priority={priority}
          className={`hidden h-auto ${widthClass} dark:block`}
        />
      </span>
    );
  }

  if (variant === "mark") {
    const dimClass =
      size === "sm"
        ? "h-8 w-auto"
        : size === "lg"
        ? "h-12 w-auto"
        : size === "xl"
        ? "h-16 w-auto"
        : "h-10 w-auto";

    return (
      <span className={`inline-flex items-center ${className}`}>
        <Image
          src="/images/stacknova-mark-light.png"
          alt="StackNova"
          width={712}
          height={514}
          priority={priority}
          className={`block ${dimClass} dark:hidden`}
        />
        <Image
          src="/images/stacknova-mark-dark.png"
          alt="StackNova"
          width={712}
          height={514}
          priority={priority}
          className={`hidden ${dimClass} dark:block`}
        />
      </span>
    );
  }

  // Horizontal compact lockup ideal for Navbar & Footer
  const markHeight =
    size === "sm" ? "h-8" : size === "lg" ? "h-11" : "h-9";
  const wordmarkSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-[21px]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/images/stacknova-mark-light.png"
        alt=""
        width={712}
        height={514}
        priority={priority}
        aria-hidden="true"
        className={`block ${markHeight} w-auto shrink-0 dark:hidden`}
      />
      <Image
        src="/images/stacknova-mark-dark.png"
        alt=""
        width={712}
        height={514}
        priority={priority}
        aria-hidden="true"
        className={`hidden ${markHeight} w-auto shrink-0 dark:block`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[-0.03em] ${wordmarkSize}`}
        >
          <span className="text-[#0B1033] dark:text-white">Stack</span>
          <span className="bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#9B4DFF] bg-clip-text text-transparent dark:from-[#9F63FF] dark:via-[#B87DFF] dark:to-[#F0B042]">
            Nova
          </span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-text-secondary">
            Digital Solutions
          </span>
        )}
      </span>
    </span>
  );
}
