import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Reveal from "./Reveal";

const stats = [
  { value: "1M+", caption: "Classes enrolled", tone: "blue" },
  { value: "13+", caption: "Countries", tone: "purple" },
  { value: "1:1", caption: "Live classes", tone: "ink" },
  { value: "Free", caption: "Trial class", tone: "ink" },
];

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    if (!("IntersectionObserver" in window)) {
      if (!reduceMotion) video.play().catch(() => setIsPlaying(false));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduceMotion) {
          video.play().catch(() => setIsPlaying(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.48 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => setIsPlaying(false));
  };

  return (
    <div className="hero-video-frame">
      <video
        ref={videoRef}
        className="hero-video"
        src="/media/hero-video-muted.mp4"
        poster="/media/hero-poster.webp"
        muted
        playsInline
        loop
        disableRemotePlayback
        disablePictureInPicture
        preload="metadata"
        aria-label="A student reading in a library"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {!isPlaying && (
        <button className="hero-video__play" type="button" onClick={playVideo} aria-label="Play video">
          <Play size={31} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
        </button>
      )}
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
      <a className="button button--small proof-button" href="#trial">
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
                  initial={reduceMotion ? false : { opacity: 0, y: -34, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: -12 }}
                  transition={{ type: "spring", stiffness: 240, damping: 14, delay: 0.34 }}
                >
                  Ages 4-16
                </motion.span>
                <motion.span
                  className="hanging-label hanging-label--classes"
                  initial={reduceMotion ? false : { opacity: 0, y: -42, rotate: 1 }}
                  animate={{ opacity: 1, y: 0, rotate: -10 }}
                  transition={{ type: "spring", stiffness: 230, damping: 13, delay: 0.52 }}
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