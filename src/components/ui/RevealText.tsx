"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function RevealText({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.035,
  immediate = false,
}: RevealTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll("[data-word]");
      if (!targets.length) return;

      const fromVars = {
        yPercent: 118,
        opacity: 0,
        rotateX: 20,
      };
      const toVars = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.85,
        stagger,
        delay,
        ease: "power4.out",
      };

      if (immediate) {
        gsap.fromTo(targets, fromVars, toVars);
      } else {
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            end: "bottom 18%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, [delay, immediate, stagger]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        containerRef.current = node;
      }}
      style={{ perspective: "900px" }}
      className={className}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            data-word
            style={{ transformOrigin: "bottom center" }}
            className="inline-block will-change-transform"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
