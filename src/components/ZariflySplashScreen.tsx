import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_ZARIFLY_LOGO } from '../lib/brandAssets';

interface ZariflySplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

const DURATION_MS = 2350;

export function ZariflySplashScreen({ visible, onComplete }: ZariflySplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) {
      setExiting(false);
      return;
    }

    const totalMs = prefersReducedMotion ? 650 : DURATION_MS;
    const timer = window.setTimeout(() => {
      setExiting(true);
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  useEffect(() => {
    if (!exiting) return;
    const exitTimer = window.setTimeout(() => {
      onComplete();
    }, 360);
    return () => window.clearTimeout(exitTimer);
  }, [exiting, onComplete]);

  const handleDismiss = () => {
    if (!exiting) setExiting(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zarifly-splash-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="ZARIFLY Welcome Splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.03 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#181326] text-white select-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 60% at 50% 42%, rgba(124, 58, 237, 0.24) 0%, rgba(255, 77, 141, 0.09) 42%, rgba(24, 19, 38, 1) 78%)',
          }}
        >
          {/* Ambient Silk Shimmer Veil (GPU transform/opacity only) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: exiting ? 0 : 0.9, scale: 1.05 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div
              className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  'conic-gradient(from 40deg, rgba(226,183,107,0.35), rgba(255,77,141,0.22), rgba(124,58,237,0.28), rgba(6,182,212,0.18), rgba(226,183,107,0.35))',
              }}
            />
          </motion.div>

          {/* Top Editorial Signature */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 pt-8 sm:pt-10 px-6 text-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#E2B76B]/90">
              House of Modest Craft · Est. India
            </p>
          </motion.div>

          {/* Centerpiece: Hand-Traced Mughal Arch Lattice + Official ZariFly™ Logo */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-md">
            <div className="relative w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
              {/* Animated Gold & Rose Zari Geometry */}
              <svg
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient id="splashGoldGrad" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E2B76B" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#FF4D8D" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.85" />
                  </linearGradient>
                </defs>

                {/* Outer Octagonal Rub el Hizb Frame */}
                <motion.rect
                  x="54"
                  y="54"
                  width="212"
                  height="212"
                  rx="24"
                  stroke="url(#splashGoldGrad)"
                  strokeWidth="1.25"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: prefersReducedMotion ? 0.1 : 1.05, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.rect
                  x="54"
                  y="54"
                  width="212"
                  height="212"
                  rx="24"
                  transform="rotate(45 160 160)"
                  stroke="#E2B76B"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.65 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.1 : 1.15,
                    delay: 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />

                {/* Inner Delicate Arch Halo */}
                <motion.circle
                  cx="160"
                  cy="160"
                  r="116"
                  stroke="#E2B76B"
                  strokeWidth="0.9"
                  strokeDasharray="4 6"
                  strokeOpacity="0.4"
                  initial={{ opacity: 0, rotate: -18, scale: 0.92 }}
                  animate={{ opacity: 0.75, rotate: 0, scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              {/* Official Metallic Gold ZariFly™ Wordmark + Sheen Sweep */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.75,
                  delay: prefersReducedMotion ? 0 : 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex items-center justify-center w-[210px] h-[110px] sm:w-[240px] sm:h-[126px] overflow-hidden"
              >
                <img
                  src={OFFICIAL_ZARIFLY_LOGO}
                  alt="ZariFly"
                  referrerPolicy="no-referrer"
                  className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] max-w-none object-contain brightness-115 contrast-110 drop-shadow-[0_6px_24px_rgba(226,183,107,0.42)]"
                />

                {/* Diagonal Atelier Silk Sheen Sweep */}
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-140%', opacity: 0 }}
                    animate={{ x: '160%', opacity: [0, 0.55, 0] }}
                    transition={{ duration: 1.15, delay: 0.65, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-4 w-16 -skew-x-24 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                )}
              </motion.div>
            </div>

            {/* Brand Tagline & Craftsmanship Trio */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 text-center space-y-2"
            >
              <p className="font-editorial italic text-2xl sm:text-[28px] text-[#FDF8F2] tracking-wide">
                Zari · Zardozi · Nakashi
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-[#C8BEDF] tracking-wide">
                <span>Hijabs</span>
                <span aria-hidden="true">·</span>
                <span>Naqaabs</span>
                <span aria-hidden="true">·</span>
                <span>Dupattas</span>
              </div>
              <p className="text-[11px] text-[#9E93BA]">Curated by Sama Shaikh</p>
            </motion.div>

            {/* Hairline Gold-Silk Progress Track */}
            <div className="mt-7 w-44 sm:w-52 h-[2px] rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.4 : (DURATION_MS - 250) / 1000,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#E2B76B] via-[#FF4D8D] to-[#7C3AED]"
              />
            </div>
          </div>

          {/* Bottom Action: Instant Enter / Skip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 pb-8 sm:pb-10 px-6 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[44px] px-5 py-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/12 text-xs font-semibold tracking-wider uppercase text-[#EDE7FA] inline-flex items-center gap-2 transition-colors active:scale-[0.97]"
            >
              <span>Enter Boutique</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E2B76B]" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
