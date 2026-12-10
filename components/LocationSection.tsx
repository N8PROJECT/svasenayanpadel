"use client";

import { PrimaryButton } from "./ui";
import { Reveal } from "@/lib/motion";
import { CLUB_NAME, HOURS } from "@/lib/data";

const MAP_QUERY = encodeURIComponent(`${CLUB_NAME}, STC Senayan, Jakarta`);

export function LocationSection() {
  return (
    <section id="location" className="section section--ivory location" aria-labelledby="location-title">
      <div className="container location-grid">
        <Reveal className="location-copy">
          <h2 id="location-title" className="heading-xl loc-title">
            Meet us <span className="serif">in Senayan.</span>
          </h2>
          <address className="loc-card-address">
            <strong>STC Senayan, Level 6</strong><br />
            Jl. Asia Afrika No. 1, RT 1/RW 3, Gelora, Tanah Abang,<br />
            Central Jakarta 10270, Indonesia
          </address>
          <div className="venue-hours">
            <h3 className="meta">Opening hours (WIB)</h3>
            <dl>
              {HOURS.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
          <PrimaryButton href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} external icon>
            Get directions
          </PrimaryButton>
        </Reveal>
        <Reveal className="loc-map">
          <iframe
            title={`Map showing ${CLUB_NAME}`}
            src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
