"use client";

import { Reveal, Stagger, Item } from "@/lib/motion";
import { BOOK_URL, CLUB_NAME, CONTACTS, INSTAGRAM_URL, NAV } from "@/lib/data";
import { GrainOverlay, PrimaryButton } from "./ui";

export default function Footer() {
  return (
    <footer id="contact" className="footer" aria-labelledby="footer-title">
      <GrainOverlay strong />
      <div className="container footer-top above-grain">
        <Reveal className="footer-cta">
          <h2 id="footer-title" className="heading-xl">
            Step onto <span className="serif">the court.</span>
          </h2>
          <PrimaryButton href={BOOK_URL} icon>Book a court</PrimaryButton>
        </Reveal>
        <Stagger className="footer-links" gap={0.1}>
          <Item>
            <h3 className="meta">Navigate</h3>
            <ul>
              {NAV.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </Item>
          <Item>
            <h3 className="meta">Contact</h3>
            <ul>
              {CONTACTS.map(({ label, href }) => (
                <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </Item>
          <Item>
            <h3 className="meta">Social</h3>
            <ul>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@svasenayanpadel</a></li>
            </ul>
          </Item>
        </Stagger>
      </div>
      <Reveal className="footer-bottom">
        <div className="container above-grain legal-row">
          <p className="meta">© {new Date().getFullYear()} {CLUB_NAME}.</p>
        </div>
      </Reveal>
    </footer>
  );
}
