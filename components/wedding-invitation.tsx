"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

const events = [
  {
    day: "21",
    month: "AUG",
    weekday: "Saturday",
    time: "10:00 AM",
    title: "Nichayathartham",
    place: "Thinnai Hall, Ancestral House",
    address: "Muthu Vinayagar Kovil Street, Kanadukathan",
  },
  {
    day: "21",
    month: "AUG",
    weekday: "Saturday",
    time: "05:30 PM",
    title: "Kaappu Kattu & Mehendi",
    place: "Inner Courtyard, Aayiram Jannal Veedu",
    address: "Kanadukathan, Karaikudi",
  },
  {
    day: "23",
    month: "AUG",
    weekday: "Monday",
    time: "08:30 AM",
    title: "Muhurtham",
    place: "Kalyana Mandapam, Heritage Mansion",
    address: "No. 7, Muthu Vinayagar Kovil Street, Kanadukathan",
  },
  {
    day: "23",
    month: "AUG",
    weekday: "Monday",
    time: "07:00 PM",
    title: "Reception",
    place: "Lamp-lit Verandah, Heritage Mansion",
    address: "No. 7, Muthu Vinayagar Kovil Street, Kanadukathan",
  },
];

const galleryImages = [
  {
    src: "/reference-media/f571170616b7.jpg",
    alt: "The couple exchanging wedding garlands at the ancestral home",
    caption: "A promise beneath the carved gateway",
  },
  {
    src: "/reference-media/2cdcfcfb7965.jpg",
    alt: "Karthikeyan and Aishwarya together in traditional wedding attire",
    caption: "Together at the ancestral home",
  },
  {
    src: "/reference-media/d5f84d2a7ebc.jpg",
    alt: "A Chettinad heritage mansion prepared for the wedding",
    caption: "The Aayiram Jannal Veedu",
  },
  {
    src: "/reference-media/b40453a03f14.jpg",
    alt: "A groom in traditional white wedding attire",
    caption: "The groom",
  },
  {
    src: "/reference-media/c46051a5537e.jpg",
    alt: "A bride wearing a red silk sari and traditional gold jewelry",
    caption: "The bride",
  },
  {
    src: "/reference-media/a0224aa955f6.jpg",
    alt: "A wedding couple sharing a moment at their heritage venue",
    caption: "A moment together",
  },
  {
    src: "/reference-media/e2ab1213f28b.jpg",
    alt: "Carved beams and wedding garlands inside the Chettinad mansion",
    caption: "Details from the heritage home",
  },
  {
    src: "/reference-media/d19528ad6d2d.jpg",
    alt: "The mansion courtyard illuminated by traditional lamps at dusk",
    caption: "Evening at the mansion",
  },
];

const mapUrl = "https://maps.google.com/?q=Kanadukathan+Chettinad+Karaikudi";
const weddingDate = new Date("2027-08-23T08:30:00+05:30").getTime();
const navigation = [
  ["HOME", "home"],
  ["COUPLE", "couple"],
  ["EVENTS", "events"],
  ["GALLERY", "gallery"],
  ["VENUE", "venue"],
  ["RSVP", "rsvp"],
] as const;

type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function Ornament({ light = false }: { light?: boolean }) {
  return (
    <span className={`ornament${light ? " ornament--light" : ""}`} aria-hidden="true">
      <span />
      <b>❁</b>
      <span />
    </span>
  );
}

function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
      <Ornament />
    </div>
  );
}

export default function WeddingInvitation() {
  const [coverState, setCoverState] = useState<"closed" | "opening" | "open">("closed");
  const [menuOpen, setMenuOpen] = useState(false);
  const [countdown, setCountdown] = useState<Countdown | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (selectedImageIndex !== null && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedImageIndex]);

  useEffect(() => {
    const updateCountdown = () => {
      const distance = Math.max(0, weddingDate - Date.now());
      setCountdown({
        days: Math.floor(distance / 86_400_000),
        hours: Math.floor((distance / 3_600_000) % 24),
        minutes: Math.floor((distance / 60_000) % 60),
        seconds: Math.floor((distance / 1_000) % 60),
      });
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  const playMusic = () => {
    const audio = musicRef.current;
    if (!audio) return;

    setMusicError("");
    void audio.play().then(() => setMusicPlaying(true)).catch(() => {
      setMusicPlaying(false);
      setMusicError("Music could not start. Please try again.");
    });
  };

  const toggleMusic = () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (audio.paused) {
      playMusic();
      return;
    }

    audio.pause();
    setMusicPlaying(false);
  };

  const openInvitation = () => {
    setCoverState("opening");
    playMusic();
    window.setTimeout(() => setCoverState("open"), 850);
  };

  return (
    <>
      <audio
        ref={musicRef}
        src="/reference-media/theme.mp3"
        loop
        preload="none"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onError={() => {
          setMusicPlaying(false);
          setMusicError("Music could not be loaded.");
        }}
      />
      <div
        className={`cover cover--${coverState}`}
        aria-hidden={coverState === "open"}
      >
        <Image
          src="/heritage-doors.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="cover__image"
        />
        <div className="cover__shade" />
        <div className="cover__frame" aria-hidden="true" />
        <div className="cover__content">
          <p className="eyebrow cover__eyebrow">Wedding Invitation</p>
          <h1>Karthikeyan</h1>
          <span className="cover__ampersand">&amp;</span>
          <h2>Aishwarya</h2>
          <p className="cover__tagline">Two families · One beautiful journey</p>
          <p className="cover__date">Monday, 23 August 2027</p>
          <p className="cover__note">The doors of our ancestral home<br />are open. Step inside and bless us.</p>
          <button
            className="button button--gold cover__button"
            onClick={openInvitation}
            disabled={coverState === "opening"}
          >
            Open invitation
          </button>
          <p className="cover__hint">Unlock the carved doors</p>
        </div>
        <div className="cover__door cover__door--left" />
        <div className="cover__door cover__door--right" />
      </div>

      <div
        className="invitation"
        aria-hidden={coverState !== "open"}
        inert={coverState !== "open"}
      >
        <button
          className="music-toggle"
          type="button"
          aria-label={`${musicPlaying ? "Pause" : "Play"} Tum Tum wedding music`}
          aria-pressed={musicPlaying}
          onClick={toggleMusic}
        >
          <span>{musicPlaying ? "Pause music" : "Play music"}</span>
          <span className="music-toggle__track">Tum Tum</span>
        </button>
        {musicError ? <span className="sr-only" role="status">{musicError}</span> : null}
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Karthikeyan and Aishwarya wedding home">
            <span>K · A</span>
            <i>Wedding</i>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={`nav-links${menuOpen ? " nav-links--open" : ""}`} aria-label="Invitation sections">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <section className="hero" id="home">
            <Image
              src="/heritage-doors.png"
              alt="Ornately carved wooden doors at a Chettinad heritage mansion"
              fill
              priority
              sizes="100vw"
              className="hero__image"
            />
            <div className="hero__veil" />
            <div className="hero__content">
              <p className="eyebrow">Wedding Invitation</p>
              <h1>Karthikeyan</h1>
              <span className="hero__ampersand">weds</span>
              <h2>Aishwarya</h2>
              <p className="hero__tagline">Two families · One beautiful journey</p>
              <p className="hero__date">Monday, 23 August 2027 <span>·</span> 08:30 AM</p>
              <p className="hero__venue">Aayiram Jannal Veedu — Chettinad Heritage Mansion</p>
              <a className="scroll-cue" href="#couple">Scroll <span aria-hidden="true">↓</span></a>
            </div>
          </section>

          <section className="couple section section--cream" id="couple">
            <SectionHeading eyebrow="Together with their families">The Couple</SectionHeading>
            <div className="couple__layout">
              <figure className="couple__portrait">
                <Image
                  src="/couple-portrait.png"
                  alt="A South Indian couple in wedding attire at a heritage mansion"
                  fill
                  sizes="(max-width: 760px) 100vw, 48vw"
                />
                <figcaption>Framed in the family verandah</figcaption>
              </figure>
              <div className="couple__profiles">
                <article className="profile-card">
                  <span className="profile-card__role">The Groom</span>
                  <div className="profile-card__portrait">
                    <Image src="/reference-media/a0224aa955f6.jpg" alt="Karthikeyan in traditional wedding attire" fill sizes="96px" />
                  </div>
                  <h3>Karthikeyan</h3>
                  <p className="profile-card__label">Son of</p>
                  <p>Mr. Subramanian Pillai<br /><span>&amp;</span><br />Mrs. Meenakshi Subramanian</p>
                </article>
                <Ornament />
                <article className="profile-card">
                  <span className="profile-card__role">The Bride</span>
                  <div className="profile-card__portrait">
                    <Image src="/reference-media/b40453a03f14.jpg" alt="Aishwarya in a red silk sari and traditional gold jewelry" fill sizes="96px" />
                  </div>
                  <h3>Aishwarya</h3>
                  <p className="profile-card__label">Daughter of</p>
                  <p>Mr. Ramanathan Chettiar<br /><span>&amp;</span><br />Mrs. Lakshmi Ramanathan</p>
                </article>
              </div>
            </div>
          </section>

          <section className="blessing section">
            <Image
              src="/chettinad-courtyard.png"
              alt="A sunlit Chettinad mansion courtyard prepared for a celebration"
              fill
              sizes="100vw"
              className="blessing__image"
            />
            <div className="blessing__overlay" />
            <div className="blessing__content">
              <p className="eyebrow">With the blessings of the Almighty</p>
              <p className="blessing__intro">With the blessings of God and our beloved elders, we cordially</p>
              <p className="blessing__invite">Invite you</p>
              <p className="blessing__family">Mr. Subramanian Pillai &amp; Mrs. Meenakshi Subramanian</p>
              <span>together with</span>
              <p className="blessing__family">Mr. Ramanathan Chettiar &amp; Mrs. Lakshmi Ramanathan</p>
              <p className="blessing__closing">request the honour of your presence at the auspicious wedding ceremony of their beloved children</p>
              <p className="blessing__names">Karthikeyan <i>&amp;</i> Aishwarya</p>
            </div>
          </section>

          <section className="events section section--cream" id="events">
            <SectionHeading eyebrow="Ceremonies at the ancestral home">Wedding Events</SectionHeading>
            <div className="event-grid">
              {events.map((event) => (
                <article className="event-card" key={event.title}>
                  <div className="event-card__date">
                    <strong>{event.day}</strong>
                    <span>{event.month}</span>
                    <small>2027</small>
                  </div>
                  <div className="event-card__body">
                    <h3>{event.title}</h3>
                    <p className="event-card__time">{event.weekday} <span>·</span> {event.time}</p>
                    <p>{event.place}</p>
                    <p className="event-card__address">{event.address}</p>
                    <a href={mapUrl} target="_blank" rel="noreferrer" aria-label={`View ${event.title} location on map`}>
                      View on map <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="memories section" id="gallery">
            <SectionHeading eyebrow="Framed in the family verandah">Memories</SectionHeading>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <figure
                  className={`gallery-grid__item${index === 0 ? " gallery-grid__item--feature" : ""}`}
                  key={image.src}
                >
                  <button
                    className="gallery-grid__button"
                    type="button"
                    aria-label={`Open ${image.caption}`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 760px) 50vw, 25vw"
                    />
                  </button>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="countdown section section--wine" aria-labelledby="countdown-title">
            <p className="eyebrow">Counting the days</p>
            <h2 id="countdown-title" className="sr-only">Time until the wedding</h2>
            <div className="countdown__units" aria-live="off">
              <div><strong>{countdown?.days ?? "—"}</strong><span>Days</span></div>
              <div><strong>{countdown ? String(countdown.hours).padStart(2, "0") : "—"}</strong><span>Hours</span></div>
              <div><strong>{countdown ? String(countdown.minutes).padStart(2, "0") : "—"}</strong><span>Minutes</span></div>
              <div><strong>{countdown ? String(countdown.seconds).padStart(2, "0") : "—"}</strong><span>Seconds</span></div>
            </div>
            <p className="countdown__caption">Until the Muhurtham <span>·</span> Monday, 23 August 2027 <span>·</span> 08:30 AM</p>
          </section>

          <section className="venue section section--cream" id="venue">
            <div className="venue__image-wrap">
              <Image src="/chettinad-courtyard.png" alt="Aayiram Jannal Veedu, a Chettinad heritage mansion courtyard" fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
            <div className="venue__content">
              <p className="eyebrow">Location</p>
              <h2>Aayiram Jannal Veedu <span>— Chettinad Heritage Mansion</span></h2>
              <p>No. 7, Muthu Vinayagar Kovil Street, Kanadukathan, Karaikudi, Tamil Nadu 630103</p>
              <div className="venue__date">Monday, 23 August 2027 <span>·</span> 08:30 AM</div>
              <a className="button button--wine" href={mapUrl} target="_blank" rel="noreferrer">View on map <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <section className="thanks section">
            <p className="eyebrow">With gratitude</p>
            <h2>Thank You</h2>
            <Ornament light />
            <p className="thanks__copy">With the blessings of the Almighty and our beloved elders, we open the doors of our ancestral home to you. Your presence beneath these carved pillars, amid the lamps and jasmine, will be the greatest blessing of all.</p>
            <p className="thanks__names">Karthikeyan <i>&amp;</i> Aishwarya</p>
            <p className="thanks__date">Monday, 23 August 2027</p>
          </section>

          <section className="rsvp section section--cream" id="rsvp">
            <SectionHeading eyebrow="Join us at the celebration">RSVP</SectionHeading>
            <p className="rsvp__copy">Kindly let us know if you will be joining us. Call us so we may welcome you at the door.</p>
            <div className="rsvp__contacts">
              <a href="tel:+919962067890">Karthikeyan <span>Call</span></a>
              <a href="tel:+919840012345">Aishwarya <span>Call</span></a>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a className="brand brand--footer" href="#home"><span>K · A</span><i>Wedding</i></a>
          <p>Karthikeyan <i>&amp;</i> Aishwarya</p>
          <span>23 · 08 · 2027</span>
          <small>Wedding Invitation</small>
        </footer>

        {selectedImageIndex !== null ? (
          <dialog
            ref={lightboxRef}
            className="lightbox"
            aria-labelledby="lightbox-caption"
            onClose={() => setSelectedImageIndex(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedImageIndex(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                setSelectedImageIndex((selectedImageIndex + 1) % galleryImages.length);
              }
              if (event.key === "ArrowLeft") {
                setSelectedImageIndex((selectedImageIndex - 1 + galleryImages.length) % galleryImages.length);
              }
            }}
          >
            <button
              className="lightbox__close"
              type="button"
              aria-label="Close photograph"
              onClick={() => setSelectedImageIndex(null)}
            >
              Close
            </button>
            <button
              className="lightbox__previous"
              type="button"
              aria-label="Previous photograph"
              onClick={() => setSelectedImageIndex((selectedImageIndex - 1 + galleryImages.length) % galleryImages.length)}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <div className="lightbox__image-wrap">
              <Image
                src={galleryImages[selectedImageIndex].src}
                alt={galleryImages[selectedImageIndex].alt}
                fill
                sizes="(max-width: 760px) 92vw, 78vw"
                priority
              />
            </div>
            <p className="lightbox__caption" id="lightbox-caption">
              {galleryImages[selectedImageIndex].caption}
            </p>
            <button
              className="lightbox__next"
              type="button"
              aria-label="Next photograph"
              onClick={() => setSelectedImageIndex((selectedImageIndex + 1) % galleryImages.length)}
            >
              <span aria-hidden="true">›</span>
            </button>
          </dialog>
        ) : null}
      </div>
    </>
  );
}
