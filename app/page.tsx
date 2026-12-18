import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Mail,
  MessageCircle,
  Phone,
  Play,
  Plus,
} from "lucide-react";
import { BookingProvider, BookButton } from "@/components/booking";
import { Brand } from "@/components/brand";
import { Navigation } from "@/components/navigation";
import { Showcase } from "@/components/showcase";
import { business, location } from "@/lib/business";

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="headline">
      <div className="frame">
        <h1 id="headline">
          Bringing light,
          <br /> sound, and life
          <br /> <span className="text-leaf">to every event.</span>
        </h1>
        <p className="intro">
          Lights and sound rentals for weddings, birthdays, church events, and
          more.
        </p>
        <div className="actions flex flex-wrap gap-3">
          <a
            className="btn primary"
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Us on Facebook"
          >
            <MessageCircle size={21} aria-hidden /> Message Us
          </a>
          <a href="#services" className="btn secondary">
            Our Services <ArrowDown size={18} aria-hidden />
          </a>
        </div>
      </div>
      <Showcase />
    </section>
  );
}

const rentals = [
  {
    title: "Sound Systems",
    image: "sound",
    alt: "Faders and level controls on an audio mixing desk",
    description:
      "Keep speeches clear and music easy to hear, from the first welcome to the last dance.",
  },
  {
    title: "Event Lighting",
    image: "lighting",
    alt: "A row of green and white event lights",
    description:
      "Light up the stage, bring out the colors of your backdrop, or soften the room for dinner.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="frame section services"
      aria-labelledby="services-heading"
    >
      <div>
        <h2 id="services-heading">Our Services</h2>
        <p className="copy">
          Rent lights, a sound system, or both. Tell us about your venue and
          guest count so we can recommend a setup and quote a rental package.
        </p>
        <BookButton className="text-link">
          Get a Quote <ArrowUpRight size={20} aria-hidden />
        </BookButton>
      </div>
      {rentals.map(({ title, image, description, alt }) => (
        <article key={title}>
          <div className="service-photo">
            <Image
              src={`/images/${image}.webp`}
              fill
              sizes="(max-width: 639px) 92vw, (max-width: 959px) 48vw, 32vw"
              alt={alt}
            />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}

const shots = [
  { key: "team", alt: "Elyon Gen crew at the venue in Laguna" },
  { key: "party", alt: "Red year-end party backdrop lit by floor lights" },
  { key: "desk", alt: "The team at the event sound desk" },
];

function Events() {
  return (
    <section
      id="events"
      className="bg-midnight text-soft"
      aria-labelledby="events-heading"
    >
      <div className="frame section events">
        <div className="event-copy">
          <h2 id="events-heading">About Elyon Gen</h2>
          <p className="copy">
            We’re based in {location}. Our team sets up both lighting and sound,
            so you have one point of contact for everything from the first
            speech to the dance floor.
          </p>
          <h3>Year-end party in Laguna</h3>
          <p className="copy">
            Take a look behind the scenes at Monte Vista Resorts, from the sound
            desk to the party backdrop.
          </p>
          <a
            href={business.reel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary"
          >
            <Play size={17} aria-hidden /> Watch on Facebook
          </a>
        </div>
        <div className="gallery">
          {shots.map(({ key, alt }) => (
            <div key={key} className={key}>
              <Image
                src="/images/laguna.jpg"
                width={1064}
                height={1944}
                sizes="(max-width: 639px) 130vw, 1080px"
                alt={alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "How much does a rental cost?",
    "Send your event date, venue, guest count, and the services you need. Ask for a quote that lists the equipment, rental hours, setup, and any travel fees.",
  ],
  [
    "Can I rent just lights or just sound?",
    "Yes. Choose event lighting or a sound system on the inquiry form. If you’re unsure, choose “Help me choose” and tell us what’s happening during your event.",
  ],
  [
    "What equipment comes with my package?",
    "Ask us for an equipment list for your venue. If you need specific microphones, speaker coverage, lighting, or a backdrop, include those requests so we can check availability and pricing.",
  ],
  [
    `Do you cover venues outside ${location}?`,
    "We’ve worked in Laguna. Send your venue name and city so we can check travel arrangements and any extra costs for your location.",
  ],
  [
    "How do I book a date?",
    "Select Book Now, fill out the form, then review and send the draft in your email app. Your date is only reserved once you receive confirmation from Elyon Gen.",
  ],
];

function Questions() {
  return (
    <section
      className="frame section questions"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div>
        <h2 id="faq-heading">Common questions</h2>
        <a
          href={business.messenger}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          <MessageCircle size={19} aria-hidden /> Message Us
        </a>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <Plus size={20} aria-hidden />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const [mailbox, domain] = business.email.split("@");
  return (
    <footer id="contact" className="bg-midnight text-soft">
      <div className="frame">
        <div className="contact">
          <div>
            <h2>Planning an event?</h2>
            <BookButton className="btn primary">
              <CalendarDays size={19} aria-hidden />
              Book Now
            </BookButton>
          </div>
          <div>
            <h3>Contact Us</h3>
            <a href={`tel:${business.telephone}`}>
              <Phone size={18} aria-hidden />
              {business.phone}
            </a>
            <a href={`mailto:${business.email}`}>
              <Mail size={18} aria-hidden />
              <span>
                {mailbox}
                <wbr />@{domain}
              </span>
            </a>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook <ArrowUpRight size={17} aria-hidden />
            </a>
            <a
              href={business.messenger}
              target="_blank"
              rel="noopener noreferrer"
            >
              Messenger <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        </div>
        <div className="about">
          <Brand />
          <p>{location}, Philippines</p>
          <a className="back-link" href="#home">
            Back to top <ArrowUp size={17} aria-hidden />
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
        <Events />
        <Questions />
      </main>
      <Footer />
    </BookingProvider>
  );
}
