import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BookingProvider, BookButton } from "@/components/booking";
import { Brand, Wordmark } from "@/components/brand";
import { Navigation, QuickLinks } from "@/components/navigation";
import { ScrollReveals } from "@/components/scroll-reveals";
import { Showcase } from "@/components/showcase";
import {
  ExecutionIcon,
  LightingIcon,
  SetupIcon,
  SpeakerIcon,
  SpotlightIcon,
  StageIcon,
  SupportIcon,
  TeamIcon,
  WaveformIcon,
} from "@/components/service-icons";
import {
  BookingBackground,
  EquipmentWave,
  HeroLeaf,
} from "@/components/decoration";
import { business, location } from "@/lib/business";

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="headline">
      <div className="stage" aria-hidden="true">
        <Image
          src="/images/stage.webp"
          alt=""
          fill
          unoptimized
          preload
          fetchPriority="high"
        />
        <Wordmark />
      </div>
      <div className="frame">
        <h1 id="headline">
          <span>Lights. Sound.</span>
          <br />
          <span>Energy for</span>
          <br />
          <span>
            <em>Every Event.</em>
          </span>
        </h1>
        <p>
          Professional lights and sounds rental for weddings, birthdays,
          corporate events, parties, and special occasions.
        </p>
        <BookButton className="btn">
          Book Your Event Now <ArrowRight aria-hidden />
        </BookButton>
      </div>
      <HeroLeaf />
    </section>
  );
}

const services = [
  {
    icon: SpotlightIcon,
    title: "Lights Rental",
    description:
      "Professional lighting setups that set the perfect mood for your event.",
  },
  {
    icon: SpeakerIcon,
    title: "Sound System\nRental",
    description:
      "High-quality, powerful, and crystal-clear audio for any venue.",
  },
  {
    icon: StageIcon,
    title: "Full Event\nSetup",
    description: "Lighting and sound arranged to suit your venue and program.",
  },
  {
    icon: SupportIcon,
    title: "On-Site\nTechnical Support",
    description:
      "Ask about on-site support for sound and lighting during your event.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="services"
      aria-labelledby="services-title"
    >
      <p className="eyebrow" data-reveal>
        Our Services
      </p>
      <h2 id="services-title" data-reveal>
        Complete Lights and Sounds Solutions <br />
        for Any Event
      </h2>
      <ul className="features">
        {services.map(({ icon: Icon, title, description }) => (
          <li key={title} data-reveal>
            <Icon />
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Equipment() {
  return (
    <section
      id="equipment"
      className="equipment"
      aria-labelledby="equipment-title"
    >
      <div className="gear" data-reveal>
        <Image
          src="/images/equipment.webp"
          alt="Event equipment illustration with speakers, a mixing console, microphones and a green spotlight"
          fill
          unoptimized
        />
        <EquipmentWave />
      </div>
      <div className="frame">
        <p className="eyebrow" data-reveal>
          Our Equipment
        </p>
        <h2 id="equipment-title" data-reveal>
          Professional Gear
          <br />
          for a Flawless Event
        </h2>
        <p data-reveal>
          Ask about lights, speakers, microphones, and mixers for your venue,
          guest count, and program.
        </p>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: SetupIcon,
    title: "Professional\nSetup",
    description: "Proper, safe, and venue-ready installation.",
  },
  {
    icon: TeamIcon,
    title: "Reliable\nTeam",
    description: "Experienced, responsive, and event-focused.",
  },
  {
    icon: WaveformIcon,
    title: "Clean\nAudio",
    description: "Clear, balanced, and powerful sound throughout your event.",
  },
  {
    icon: LightingIcon,
    title: "Striking\nLighting",
    description: "Dynamic and elegant lighting that elevates the experience.",
  },
  {
    icon: ExecutionIcon,
    title: "Smooth Event\nExecution",
    description: "From setup to pack-up, we make it simple and stress-free.",
  },
];

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <p className="eyebrow" data-reveal>
        Why Choose Elyon Gen
      </p>
      <h2 id="about-title" data-reveal>
        The Event Partner You Can Rely On
      </h2>
      <ul className="features">
        {benefits.map(({ icon: Icon, title, description }) => (
          <li key={title} data-reveal>
            <Icon />
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const events = [
  { image: "weddings", title: "Weddings" },
  { image: "birthdays", title: "Birthdays" },
  { image: "debuts", title: "Debuts" },
  { image: "corporate", title: "Corporate Events" },
];

function Gallery() {
  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-title">
      <p className="eyebrow" data-reveal>
        Our Events
      </p>
      <h2 id="gallery-title" data-reveal>
        Events Brought to Life
      </h2>
      <p data-reveal>
        Memorable celebrations, powered by the right lights and sounds.
      </p>
      <ul className="event-strip" aria-label="Illustrations of event setups">
        {events.map(({ image, title }) => (
          <li key={image} data-reveal>
            <Image
              src={`/images/${image}.webp`}
              alt=""
              fill
              sizes="(max-width: 700px) 58vw, 32vw"
            />
            <span>{title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Booking() {
  return (
    <section className="booking" aria-labelledby="book-title">
      <BookingBackground />
      <div className="frame">
        <h2 id="book-title" data-reveal>
          Let’s Make Your Event
          <br />
          <em>Extraordinary.</em>
        </h2>
        <p data-reveal>
          Book now or inquire about our lights and sounds rental packages
          tailored to your event needs.
        </p>
        <div className="actions" data-reveal>
          <BookButton className="btn">
            Book Now <ArrowRight aria-hidden />
          </BookButton>
          <BookButton className="btn outline-btn">
            Inquire for Packages
          </BookButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [mailbox, domain] = business.email.split("@");
  return (
    <footer id="contact" data-reveal>
      <Brand />
      <nav aria-label="Quick links">
        <h2>Quick Links</h2>
        <QuickLinks />
      </nav>
      <div>
        <h2>Get in Touch</h2>
        <address>
          <a href={`tel:${business.telephone}`}>
            <Phone aria-hidden />
            {business.phone}
          </a>
          <a href={`mailto:${business.email}`}>
            <Mail aria-hidden />
            <span>
              {mailbox}
              <wbr />@{domain}
            </span>
          </a>
          <p>
            <MapPin aria-hidden />
            {location}, Philippines
          </p>
        </address>
      </div>
      <div className="social">
        <h2>Follow Us</h2>
        <div>
          <a
            aria-label="Elyon Gen on Facebook"
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M14 22v-9h3l.5-3.6H14V7c0-1.1.4-1.8 1.9-1.8H18V2a26 26 0 0 0-3-.2c-3.2 0-5.3 1.9-5.3 5.4v2.2H6.5V13h3.2v9Z" />
            </svg>
          </a>
          <a
            aria-label="Message Elyon Gen on Messenger"
            href={business.messenger}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              fillRule="evenodd"
            >
              <path d="M12 2a10 9.6 0 0 0-7 16.6l.3 3.2 3.2-1.4A10 9.6 0 1 0 12 2Zm-6.5 13 5-6.4 3.4 2.6 4.6-2.6-5 6.4-3.3-2.6Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <BookingProvider>
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Equipment />
        <About />
        <Gallery />
        <Showcase />
        <Booking />
      </main>
      <Footer />
      <ScrollReveals />
    </BookingProvider>
  );
}
