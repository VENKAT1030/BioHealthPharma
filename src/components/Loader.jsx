
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { easeOut } from "../animations/variants";

const NAME = ["BIOHEALTH", "PHARMA"];

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onFinish?.();
      return;
    }

    const start = performance.now();
    const minDuration = 500;
    let frame;
    let timer;
    let pageReady = document.readyState === "complete";

    const handleLoad = () => {
      pageReady = true;
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    const tick = (now) => {
      const elapsed = now - start;
      const timePct = Math.min(100, (elapsed / minDuration) * 100);
      const pct = pageReady ? timePct : Math.min(85, timePct);

      setProgress(pct);

      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);

        timer = setTimeout(() => {
          onFinish?.();
        }, 200);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("load", handleLoad);

      if (frame) cancelAnimationFrame(frame);
      if (timer) clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy"
          exit={{
            opacity: 0,
            transition: {
              duration: 0.2,
              ease: easeOut,
            },
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.2,
              ease: easeOut,
            }}
          >
            <Logo variant="light" size={70} />
          </motion.div>

          <div className="mt-6 flex flex-wrap justify-center gap-x-3 px-5 text-center font-heading text-[clamp(1.15rem,5vw,1.5rem)] font-semibold tracking-[0.12em] text-white sm:gap-x-4 sm:tracking-[0.18em]">
            {NAME.map((word) => (
              <span key={word} className="inline-flex whitespace-nowrap">
                {word}
              </span>
            ))}
          </div>

          <p className="mt-3 px-5 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-medgreen sm:text-xs sm:tracking-[0.3em]">
            Trusted Pharmaceutical Solutions
          </p>

          <div className="mt-10 h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-medgreen transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
