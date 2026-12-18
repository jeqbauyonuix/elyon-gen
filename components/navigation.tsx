"use client";

import { Fragment, useEffect, useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  CalendarDays,
  House,
  Images,
  Phone,
} from "lucide-react";
import { BookButton } from "./booking";
import { Brand } from "./brand";
import { business } from "@/lib/business";

const links = [
  { id: "home", label: "Home", icon: House },
  { id: "services", label: "Services", icon: AudioLines },
  { id: "events", label: "About & Events", icon: Images },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact", icon: Phone },
];

export function Navigation() {
  const [current, setCurrent] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)!);
    function update() {
      const atBottom =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      const active = sections.findLast(
        (section) => section.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      setCurrent(atBottom ? "contact" : (active?.id ?? "home"));
      setScrolled(window.scrollY > 32);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <header className={scrolled ? "masthead scrolled" : "masthead"}>
        <div className="frame flex items-center justify-between">
          <Brand />
          <nav aria-label="Primary" className="desktop-nav">
            {links.map(({ id, label }) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={current === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <BookButton className="btn primary header-book">
            Book Now <ArrowUpRight size={19} aria-hidden />
          </BookButton>
          <a className="call-link" href={`tel:${business.telephone}`}>
            <Phone size={16} aria-hidden /> Call Us
          </a>
        </div>
      </header>
      <nav aria-label="Mobile" className="dock">
        {links.map(
          ({ id, label, icon: Icon }) =>
            Icon && (
              <Fragment key={id}>
                {id === "events" && (
                  <BookButton>
                    <CalendarDays size={21} aria-hidden />
                    Book Now
                  </BookButton>
                )}
                <a
                  href={`#${id}`}
                  aria-current={current === id ? "location" : undefined}
                >
                  <Icon size={21} aria-hidden />
                  {id === "events" ? "Events" : label}
                </a>
              </Fragment>
            ),
        )}
      </nav>
    </>
  );
}
