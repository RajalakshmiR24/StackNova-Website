"use client";

import React from "react";

/**
 * Refined ambient background animation featuring a delicate small StackNova
 * arrow-rocket gliding smoothly along a soft golden-violet trajectory arc
 * with twinkling four-point nova stars.
 *
 * Designed to stay airy and subtle behind content in both dark and light modes.
 * Respects prefers-reduced-motion automatically.
 */
export function RocketBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="nova-rocket-backdrop pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="rb-arc-subtle" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#345CFF" stopOpacity="0" />
            <stop offset="35%" stopColor="#7C2AE8" stopOpacity="0.32" />
            <stop offset="75%" stopColor="#E89B2D" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#F7C96D" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="rb-trail-glow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F7C96D" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#E89B2D" stopOpacity="0.58" />
            <stop offset="80%" stopColor="#7C2AE8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#7C2AE8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="rb-hull-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7C96D" />
            <stop offset="40%" stopColor="#7C2AE8" />
            <stop offset="100%" stopColor="#1B2358" />
          </linearGradient>

          <linearGradient id="rb-hull-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E89B2D" />
            <stop offset="42%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#0B1033" />
          </linearGradient>

          <path
            id="rb-path-orbit"
            d="M -160 560 C 320 430, 820 240, 1580 -50"
            fill="none"
          />
          <path
            id="rb-path-orbit-high"
            d="M -120 790 C 360 640, 880 390, 1560 40"
            fill="none"
          />
        </defs>

        {/* Subtle dashed orbital trajectory guide */}
        <use
          href="#rb-path-orbit"
          stroke="url(#rb-arc-subtle)"
          strokeWidth="1.15"
          strokeDasharray="6 10"
          className="opacity-45 dark:opacity-55"
        />

        {/* Ambient twinkling four-point nova stars */}
        <g className="nova-bg-stars">
          <path
            d="M1110 175 L1113.5 187.5 L1126 191 L1113.5 194.5 L1110 207 L1106.5 194.5 L1094 191 L1106.5 187.5 Z"
            fill="#F0B042"
            className="animate-nova-twinkle opacity-40 dark:opacity-60"
          />
          <path
            d="M420 530 L422.5 538.5 L431 541 L422.5 543.5 L420 552 L417.5 543.5 L409 541 L417.5 538.5 Z"
            fill="#9353FF"
            className="animate-nova-twinkle-delay opacity-30 dark:opacity-50"
          />
          <path
            d="M845 315 L847 322 L854 324 L847 326 L845 333 L843 326 L836 324 L843 322 Z"
            fill="#F7C96D"
            className="animate-nova-twinkle opacity-30 dark:opacity-45"
          />
          <path
            d="M235 280 L237 286 L243 288 L237 290 L235 296 L233 290 L227 288 L233 286 Z"
            fill="#7C2AE8"
            className="animate-nova-twinkle-delay opacity-25 dark:opacity-40"
          />
        </g>

        {/* Small delicate StackNova arrow-rocket gliding smoothly along the orbit */}
        <g className="nova-rocket-group opacity-45 dark:opacity-65">
          <animateMotion
            dur="15s"
            begin="-4s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#rb-path-orbit" />
          </animateMotion>

          <g transform="rotate(90) scale(0.54)">
            <path
              d="M -4 18 L 0 92 L 4 18 Z"
              fill="url(#rb-trail-glow)"
              opacity="0.78"
            />
            <path
              d="M -2.8 18 Q 0 32 2.8 18 Z"
              fill="#FFE49E"
              className="animate-flame-flicker"
            />
            <path d="M -7 4 L -17 17 L -8 13 Z" fill="#E89B2D" />
            <path d="M 7 4 L 17 17 L 8 13 Z" fill="#4F73FF" />
            <path
              d="M 0 -26 C 10 -12, 11 4, 7 18 L -7 18 C -11 4, -10 -12, 0 -26 Z"
              fill="url(#rb-hull-light)"
              className="dark:hidden"
            />
            <path
              d="M 0 -26 C 10 -12, 11 4, 7 18 L -7 18 C -11 4, -10 -12, 0 -26 Z"
              fill="url(#rb-hull-dark)"
              className="hidden dark:block"
            />
            <circle cx="0" cy="-5" r="3.8" fill="#FFFFFF" stroke="#F0B042" strokeWidth="1" />
          </g>
        </g>

        {/* Subtle tiny trailing starlight rocket on staggered lower diagonal */}
        <g className="nova-rocket-group opacity-30 dark:opacity-45">
          <animateMotion
            dur="19s"
            begin="-11s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#rb-path-orbit-high" />
          </animateMotion>

          <g transform="rotate(90) scale(0.4)">
            <path
              d="M -3.5 16 L 0 74 L 3.5 16 Z"
              fill="url(#rb-trail-glow)"
              opacity="0.65"
            />
            <path d="M -7 4 L -16 16 L -8 12 Z" fill="#F0B042" />
            <path d="M 7 4 L 16 16 L 8 12 Z" fill="#9353FF" />
            <path
              d="M 0 -24 C 9 -11, 10 3, 7 16 L -7 16 C -10 3, -9 -11, 0 -24 Z"
              fill="url(#rb-hull-dark)"
            />
            <circle cx="0" cy="-5" r="3.4" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}
