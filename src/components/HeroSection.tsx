import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Reveal from "./Reveal";
import { HeroMonkey } from "./MonkeyBuddy";

const stats = [
  { value: "1M+", caption: "Classes enrolled", tone: "blue" },
  { value: "13+", caption: "Countries", tone: "purple" },
  { value: "1:1", caption: "Live classes", tone: "ink" },
  { value: "Free", caption: "Trial class", tone: "ink" },
];

const preventAction = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
};

const ageLabelAnimation = {
  initial: { opacity: 0, y: -118, rotate: 6 },
  animate: {
    opacity: [0, 1, 1],
    y: [-118, 0, -16, 0, -5, 0, -1.5, 0],
    rotate: [6, -18.5, -7, -14.8, -10.4, -12.6, -11.7, -12],
  },
  transition: {
    opacity: { duration: 1.55, delay: 0.28, times: [0, 0.16, 1], ease: "easeOut" as const },
    y: {
      duration: 1.55,
      delay: 0.28,
      times: [0, 0.36, 0.52, 0.66, 0.78, 0.88, 0.94, 1],
      ease: [
        [0.55, 0, 1, 0.45],
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
      ] as [
        [number, number, number, number],
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
      ],
    },
    rotate: {
      duration: 1.55,
      delay: 0.28,
      times: [0, 0.36, 0.52, 0.66, 0.78, 0.88, 0.94, 1],
      ease: "easeInOut" as const,
    },
  },
};

const classesLabelAnimation = {
  initial: { opacity: 0, y: -136, rotate: 8 },
  animate: {
    opacity: [0, 1, 1],
    y: [-136, 0, -21, 0, -7, 0, -2.2, 0],
    rotate: [8, -17.5, -4, -13.2, -8.2, -10.8, -9.6, -10],
  },
  transition: {
    opacity: { duration: 1.72, delay: 0.48, times: [0, 0.16, 1], ease: "easeOut" as const },
    y: {
      duration: 1.72,
      delay: 0.48,
      times: [0, 0.37, 0.53, 0.67, 0.79, 0.89, 0.95, 1],
      ease: [
        [0.55, 0, 1, 0.45],
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
      ] as [
        [number, number, number, number],
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
        "easeOut",
        "easeIn",
      ],
    },
    rotate: {
      duration: 1.72,
      delay: 0.48,
      times: [0, 0.37, 0.53, 0.67, 0.79, 0.89, 0.95, 1],
      ease: "easeInOut" as const,
    },
  },
};

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    if (!reduceMotion) {
      video.play()?.catch(() => setIsPlaying(false));
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    let hasIntersected = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasIntersected = true;
          if (!reduceMotion) {
            video.play()?.catch(() => setIsPlaying(false));
          }
        } else if (hasIntersected) {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play()?.catch(() => setIsPlaying(false));
  };

  return (
    <div className="hero-video-stage">
      <HeroMonkey />
      <div className="hero-video-frame">
        <video
          ref={videoRef}
          className="hero-video"
          src={import.meta.env.BASE_URL + "media/hero-video-muted.mp4"}
          poster={import.meta.env.BASE_URL + "media/hero-poster.webp"}
          autoPlay
          muted
          playsInline
          loop
          disableRemotePlayback
          disablePictureInPicture
          preload="auto"
          aria-label="A student reading in a library"
          onPlay={() => setIsPlaying(true)}
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        {!isPlaying && (
          <button
            className="hero-video__play"
            type="button"
            onClick={playVideo}
            aria-label="Play video"
          >
            <Play size={31} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

function LearnerProof() {
  return (
    <div className="learner-proof">
      <div className="learner-proof__heading">
        <div className="learner-avatars" aria-hidden="true">
          <span className="learner-avatar learner-avatar--one" />
          <span className="learner-avatar learner-avatar--two" />
          <span className="learner-avatar learner-avatar--three" />
          <span className="learner-avatar learner-avatar--four" />
        </div>
        <span>Join <strong>1M+ Learners</strong></span>
      </div>
      <p>
        In live one-to-one classes, your child practises public speaking, learns to
        organise ideas and gets feedback from a teacher.
      </p>
      <a
        className="button button--small proof-button"
        role="button"
        tabIndex={0}
        aria-disabled="true"
        onClick={preventAction}
      >
        Book a free trial <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-intro">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-title__plain">Raise a Child Who</span>
              <span className="hero-title__script">
                Speaks With Confidence.
                <motion.span
                  className="hanging-label hanging-label--age"
                  initial={reduceMotion ? false : ageLabelAnimation.initial}
                  animate={
                    reduceMotion
                      ? { opacity: 1, y: 0, rotate: -12 }
                      : ageLabelAnimation.animate
                  }
                  transition={
                    reduceMotion ? { duration: 0 } : ageLabelAnimation.transition
                  }
                >
                  Ages 4-16
                </motion.span>
                <motion.span
                  className="hanging-label hanging-label--classes"
                  initial={reduceMotion ? false : classesLabelAnimation.initial}
                  animate={
                    reduceMotion
                      ? { opacity: 1, y: 0, rotate: -10 }
                      : classesLabelAnimation.animate
                  }
                  transition={
                    reduceMotion ? { duration: 0 } : classesLabelAnimation.transition
                  }
                >
                  1:1 Classes
                </motion.span>
              </span>
            </h1>
          </div>
          <Reveal className="hero-proof-wrap" delay={0.16}>
            <LearnerProof />
          </Reveal>
        </div>

        <Reveal className="hero-video-reveal" delay={0.08}>
          <HeroVideo />
        </Reveal>

        <div className="hero-stats" aria-label="PlanetSpark at a glance">
          {stats.map((stat, index) => (
            <Reveal className="hero-stat-reveal" delay={index * 0.06} key={stat.caption}>
              <div className={`hero-stat hero-stat--${stat.tone}`}>
                <span className="hero-stat__value">{stat.value}</span>
                <span className="hero-stat__caption">{stat.caption}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}