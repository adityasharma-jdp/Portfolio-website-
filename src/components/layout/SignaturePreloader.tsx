"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";

const CRITICAL_IMAGES = [
  "/images/aaditya-signature-dark.png",
  "/images/aaditya-primary.png",
];

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function SignaturePreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const statusLabelRef = useRef<HTMLSpanElement>(null);
  const signatureMaskRef = useRef<HTMLDivElement>(null);
  const stampFrameRef = useRef<HTMLDivElement>(null);
  const stampImpressionRef = useRef<HTMLDivElement>(null);

  const [done, setDone] = useState(false);

  const dismissOverlay = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) {
      sessionStorage.setItem("as_signature_preloader_seen", "1");
      setDone(true);
      return;
    }

    gsap.to(overlay, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.65,
      ease: "power4.inOut",
      onComplete: () => {
        sessionStorage.setItem("as_signature_preloader_seen", "1");
        setDone(true);
      },
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    const overlay = overlayRef.current;
    const alreadySeen =
      sessionStorage.getItem("as_signature_preloader_seen") === "1";

    if (alreadySeen || prefersReducedMotion()) {
      if (overlay) overlay.style.display = "none";
      const raf = window.requestAnimationFrame(() => setDone(true));
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    let signatureTriggered = false;
    let maxTarget = 0;
    const progressState = { value: 0 };

    const renderProgress = () => {
      const val = Math.min(100, Math.round(progressState.value));
      if (percentRef.current) {
        percentRef.current.textContent = `${val}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progressState.value / 100})`;
      }
    };

    const playSignatureStampSequence = () => {
      if (cancelled || signatureTriggered) return;
      signatureTriggered = true;

      const maskEl = signatureMaskRef.current;
      const stampFrame = stampFrameRef.current;
      const impression = stampImpressionRef.current;

      if (!maskEl || !stampFrame) {
        dismissOverlay();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          dismissOverlay();
        },
      });

      tl.fromTo(
        maskEl,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          ease: "power2.inOut",
        }
      )
        .to(
          stampFrame,
          { scale: 1.035, duration: 0.11, ease: "power2.out" },
          "+=0.04"
        )
        .to(stampFrame, { scale: 0.975, duration: 0.11, ease: "power3.in" })
        .to(stampFrame, { scale: 1, duration: 0.2, ease: "power2.out" });

      if (impression) {
        tl.fromTo(
          impression,
          { opacity: 0, scale: 0.94 },
          { opacity: 0.65, scale: 1, duration: 0.18, ease: "power2.out" },
          "-=0.22"
        ).to(
          impression,
          { opacity: 0.25, duration: 0.25, ease: "power2.out" },
          "+=0.04"
        );
      }

      tl.to({}, { duration: 0.3 });
    };

    const animateProgressTo = (
      nextTarget: number,
      label: string,
      forceComplete = false
    ) => {
      if (cancelled || signatureTriggered) return;
      if (!forceComplete && nextTarget <= maxTarget) return;
      maxTarget = Math.max(maxTarget, nextTarget);

      if (statusLabelRef.current) {
        statusLabelRef.current.textContent = label;
      }

      gsap.to(progressState, {
        value: maxTarget,
        duration: maxTarget === 100 ? 0.5 : 0.32,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: renderProgress,
        onComplete: () => {
          renderProgress();
          if (maxTarget >= 100 && !signatureTriggered) {
            playSignatureStampSequence();
          }
        },
      });
    };

    if (document.readyState === "complete") {
      animateProgressTo(40, "LOADING TYPOGRAPHY");
    } else {
      animateProgressTo(25, "INITIALIZING PORTFOLIO");
      window.addEventListener(
        "load",
        () => animateProgressTo(45, "LOADING TYPOGRAPHY"),
        { once: true }
      );
    }

    const fontsReady =
      "fonts" in document
        ? Promise.race([
            document.fonts.ready.then(() => undefined),
            new Promise<void>((res) => setTimeout(res, 1000)),
          ])
        : Promise.resolve();

    fontsReady.then(() => animateProgressTo(75, "LOADING PROFILE ASSETS"));

    const imagesReady = Promise.race([
      Promise.all(CRITICAL_IMAGES.map(preloadImage)).then(() => undefined),
      new Promise<void>((res) => setTimeout(res, 1300)),
    ]);

    Promise.all([fontsReady, imagesReady]).then(() => {
      animateProgressTo(100, "READY", true);
    });

    const failsafe = window.setTimeout(() => {
      if (!cancelled && !signatureTriggered) {
        animateProgressTo(100, "READY", true);
      }
    }, 2500);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      gsap.killTweensOf(progressState);
    };
  }, [dismissOverlay]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Aaditya Sharma portfolio"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#FFFFFF] px-6 py-8 text-[#111111] sm:px-12 sm:py-10"
    >
      {/* Subtle Pastel Yellow & Purple Organic Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFDF70]/45 sm:h-[420px] sm:w-[420px]"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.2em] text-[#555555]">
          Aaditya Sharma · Portfolio
        </span>
        <button
          type="button"
          onClick={dismissOverlay}
          className="rounded-full border border-[#111111]/20 bg-white px-4 py-1.5 font-mono-meta text-[10px] font-medium uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          Skip
        </button>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center px-2">
        <div
          ref={stampFrameRef}
          className="relative flex w-full max-w-[300px] items-center justify-center px-5 py-6 sm:max-w-[420px] sm:px-8 sm:py-8"
        >
          <div
            ref={stampImpressionRef}
            style={{ opacity: 0 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#9365E8]/55"
          />

          <div
            ref={signatureMaskRef}
            style={{ clipPath: "inset(0% 100% 0% 0%)" }}
            className="relative w-full will-change-[clip-path]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/aaditya-signature-dark.png"
              alt="Aaditya Sharma handwritten signature"
              width={1024}
              height={395}
              className="h-auto w-full select-none object-contain"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-3">
        <div className="flex items-end justify-between gap-4">
          <span
            ref={statusLabelRef}
            className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.2em] text-[#555555]"
          >
            INITIALIZING PORTFOLIO
          </span>
          <span
            ref={percentRef}
            className="font-mono-meta text-2xl font-semibold tabular-nums text-[#111111] sm:text-3xl"
          >
            0%
          </span>
        </div>

        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#111111]/10">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-[#9365E8] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
