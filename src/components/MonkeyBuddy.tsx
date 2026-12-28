import { motion, useReducedMotion } from "framer-motion";

type MonkeyFaceProps = {
  reduceMotion: boolean;
  isCard?: boolean;
};

function MonkeyArtwork({ reduceMotion, isCard = false }: MonkeyFaceProps) {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="monkey-svg"
    >
      {/* Curled tail peeking on the right */}
      <motion.path
        d="M66 49C75 49 82 42 80 34C78.8 29.2 73 27.5 71 31.8C69.6 34.8 72.5 37.8 75 36.2"
        stroke="#73452C"
        strokeWidth="4.2"
        strokeLinecap="round"
        style={{ transformOrigin: "66px 49px" }}
        animate={
          reduceMotion
            ? undefined
            : { rotate: isCard ? [0, 8, -4, 0] : [0, 9, -5, 4, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: isCard ? 1.8 : 4.8,
                repeat: Infinity,
                repeatDelay: isCard ? 0.4 : 1.2,
                ease: "easeInOut",
              }
        }
      />

      {/* Left ear */}
      <motion.g
        style={{ transformOrigin: "26px 28px" }}
        animate={
          reduceMotion ? undefined : { rotate: [0, -7, 0, -3, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 4.4,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
              }
        }
      >
        <circle cx="21" cy="28" r="9.5" fill="#8B5A3C" stroke="#5A3621" strokeWidth="2.2" />
        <circle cx="21.5" cy="28.3" r="5" fill="#F2C8A5" />
      </motion.g>

      {/* Right ear */}
      <motion.g
        style={{ transformOrigin: "62px 28px" }}
        animate={
          reduceMotion ? undefined : { rotate: [0, 7, 0, 3, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 4.4,
                delay: 0.14,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
              }
        }
      >
        <circle cx="67" cy="28" r="9.5" fill="#8B5A3C" stroke="#5A3621" strokeWidth="2.2" />
        <circle cx="66.5" cy="28.3" r="5" fill="#F2C8A5" />
      </motion.g>

      {/* Head & soft hair tuft */}
      <path
        d="M44 10C41.5 6 37.5 6.8 39 11.2C36 9.8 34.4 12.2 36.2 14.5C27.5 16.5 22.5 23.8 22.5 32.5C22.5 43.2 31.8 50.5 44 50.5C56.2 50.5 65.5 43.2 65.5 32.5C65.5 22.8 58.6 15.2 48.2 14C47.5 11.5 45.8 9.2 44 10Z"
        fill="#8B5A3C"
        stroke="#5A3621"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Heart-shaped face mask */}
      <path
        d="M44 25.5C40.5 21.8 32 23 30.2 30.2C28.8 35.8 31.5 40.5 34.8 42.8C36.6 45.8 39.8 48 44 48C48.2 48 51.4 45.8 53.2 42.8C56.5 40.5 59.2 35.8 57.8 30.2C56 23 47.5 21.8 44 25.5Z"
        fill="#F6D9BC"
      />

      {/* Rosy cheeks */}
      <ellipse cx="33.5" cy="37.2" rx="3.3" ry="2" fill="#F2A39E" opacity="0.65" />
      <ellipse cx="54.5" cy="37.2" rx="3.3" ry="2" fill="#F2A39E" opacity="0.65" />

      {/* Eyes with gentle natural blink */}
      <motion.g
        style={{ transformOrigin: "44px 31.5px" }}
        animate={
          reduceMotion
            ? undefined
            : { scaleY: [1, 1, 0.1, 1, 1] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 4.8,
                times: [0, 0.9, 0.94, 0.98, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <circle cx="37.6" cy="31.5" r="2.7" fill="#171F3B" />
        <circle cx="50.4" cy="31.5" r="2.7" fill="#171F3B" />
        <circle cx="36.8" cy="30.6" r="0.95" fill="#FFFFFF" />
        <circle cx="49.6" cy="30.6" r="0.95" fill="#FFFFFF" />
      </motion.g>

      {/* Tiny smile & nose */}
      <ellipse cx="44" cy="36.2" rx="2.1" ry="1.3" fill="#5A3621" opacity="0.82" />
      <path
        d="M39.5 40.2C41.8 42.4 46.2 42.4 48.5 40.2"
        stroke="#5A3621"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Little paws resting on the ledge */}
      <g>
        <rect x="27" y="47" width="11" height="8" rx="4" fill="#8B5A3C" stroke="#5A3621" strokeWidth="2" />
        <path d="M30.8 49.5V52.5M34.2 49.5V52.5" stroke="#5A3621" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="50" y="47" width="11" height="8" rx="4" fill="#8B5A3C" stroke="#5A3621" strokeWidth="2" />
        <path d="M53.8 49.5V52.5M57.2 49.5V52.5" stroke="#5A3621" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function HeroMonkey() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      className="hero-monkey"
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, y: 26, rotate: 4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 190,
              damping: 16,
              delay: 1.05,
            }
      }
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 3.8,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <MonkeyArtwork reduceMotion={reduceMotion} />
      </motion.div>
    </motion.div>
  );
}

export function CardMonkey({ active }: { active: boolean }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.span
      className="course-card__monkey"
      aria-hidden="true"
      initial={false}
      animate={
        active
          ? { opacity: 1, y: 2, rotate: -6, scale: 1 }
          : { opacity: 0, y: 34, rotate: 6, scale: 0.92 }
      }
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 280, damping: 18 }
      }
    >
      <MonkeyArtwork reduceMotion={reduceMotion || !active} isCard />
    </motion.span>
  );
}
