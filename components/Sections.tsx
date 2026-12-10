"use client";

import { Photo, PrimaryButton, SectionHeading } from "./ui";
import { Reveal } from "@/lib/motion";
import { BOOK_URL, INSTAGRAM_URL, STARTING_RATE } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section section--cream" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <SectionHeading
            id="about-title"
            title={<>Find your <span className="serif">game.</span></>}
          />
        </Reveal>
        <Reveal>
          <p className="body-lg">
            SVA Senayan Padel Club brings players of all levels together in the heart of Jakarta.
            Join a matchplay session, take a coaching lesson, or meet other players at a club tournament.
          </p>
          <PrimaryButton className="reclub-cta" href="https://reclub.co/id/clubs/%40sva-senayan-padel-club" external icon>
            Find club sessions on Reclub
          </PrimaryButton>
        </Reveal>
      </div>
    </section>
  );
}

export function Courts() {
  return (
    <section id="courts" className="section section--ivory" aria-labelledby="courts-title">
      <div className="container about-grid courts-grid">
        <Reveal className="about-copy">
          <SectionHeading
            id="courts-title"
            title={<>Three panoramic <span className="serif">courts.</span></>}
            intro={`Play indoors on air-conditioned courts. Court bookings start from ${STARTING_RATE}.`}
          />
          <PrimaryButton href={BOOK_URL} icon>Book a court</PrimaryButton>
        </Reveal>
        <Reveal className="venue-facilities">
          <h3 className="meta">Facilities</h3>
          <ul>
            <li>Racket rental, pro shop and ball boy service</li>
            <li>Lockers, showers and toilets</li>
            <li>Cafeteria, seating and VIP lounge</li>
            <li>Wi-Fi, prayer room and smoking area</li>
            <li>Car and motorcycle parking</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function DJSection() {
  return (
    <section id="vibes" className="section section--forest dj" aria-labelledby="dj-title">
      <div className="container dj-grid">
        <Reveal className="about-copy">
          <SectionHeading
            id="dj-title"
            title={<>The game has <span className="serif">a soundtrack.</span></>}
            intro="Selected club events bring live DJ sets courtside. Follow SVA for upcoming sessions and event announcements."
          />
          <PrimaryButton href={INSTAGRAM_URL} external icon>Follow @svasenayanpadel</PrimaryButton>
        </Reveal>
        <Reveal className="dj-media">
          <div className="dj-main">
            <Photo
              src="/images/sva-club.jpg"
              alt="DJ at the booth beside an indoor padel court"
              className="dj-booth-photo"
              ratio="4 / 5"
              sizes="(min-width:1024px) 36vw, 80vw"
            />
          </div>
          <div className="dj-second">
            <Photo
              src="/images/sva-club.jpg"
              alt="Disco balls and padel ball decor at SVA Senayan"
              className="dj-detail-photo"
              ratio="1 / 1"
              sizes="(min-width:1024px) 20vw, 45vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
