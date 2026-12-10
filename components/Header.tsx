"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { NAV, BOOK_URL, CLUB_NAME } from "@/lib/data";
import { Arrow, PrimaryButton } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter(
      Boolean,
    ) as Element[];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(`#${e.target.id}`),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuTriggerRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <motion.header
      ref={headerRef}
      className="site-header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0.1, 1] }}
    >
      <div className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <a
          href="#top"
          className="wordmark"
          aria-label={`${CLUB_NAME} — back to top`}
          onClick={() => setOpen(false)}
        >
          <Image src="/images/sva-logo.jpg" alt="" width={56} height={56} priority />
        </a>
        <nav aria-label="Primary" className="nav-desktop">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="nav-link"
              aria-current={active === n.href ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <PrimaryButton href={BOOK_URL} icon className="btn--sm nav-cta">
            Book a court
          </PrimaryButton>
          <button
            ref={menuTriggerRef}
            type="button"
            className="menu-trigger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              aria-hidden="true"
              className={`burger ${open ? "burger--open" : ""}`}
            />
          </button>
        </div>
        <nav id="mobile-menu" className="nav-mobile" aria-label="Mobile" hidden={!open}>
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              <Arrow />
            </a>
          ))}
          <PrimaryButton href={BOOK_URL} icon>Book a court</PrimaryButton>
        </nav>
      </div>
    </motion.header>
  );
}
