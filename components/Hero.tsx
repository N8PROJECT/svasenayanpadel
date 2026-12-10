"use client";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  PrimaryButton,
  GrainOverlay,
} from "./ui";
import { Stagger, Item } from "@/lib/motion";
import { BOOK_URL } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="hero-media"
        style={{ scale }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/sva-club.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </motion.div>

      <div className="hero-overlay" aria-hidden="true" />
      <GrainOverlay />

      <motion.div className="hero-inner" style={{ y: copyY }}>
        <Stagger className="hero-copy" gap={0.11}>
          <Item>
            <h1 id="hero-title" className="display-xl">
              <span className="brk">Play the game. </span>
              <span className="brk serif hero-serif">Feel the vibe.</span>
            </h1>
          </Item>
          <Item className="hero-desc">
            <p className="body-lg">
              A place to play, meet, move and stay awhile.
            </p>
          </Item>
          <Item className="hero-actions">
            <PrimaryButton href={BOOK_URL} icon>
              BOOK A COURT
            </PrimaryButton>
          </Item>
        </Stagger>
      </motion.div>
    </section>
  );
}
