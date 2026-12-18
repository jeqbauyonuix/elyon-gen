"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business } from "@/lib/business";
import { Brand } from "./brand";

const links = ["Home", "Services", "Equipment", "Gallery", "About", "Contact"];

export function QuickLinks({ current }: { current?: string }) {
  return links.map((label) => {
    const id = label.toLowerCase();
    return (
      <a
        key={id}
        href={`#${id}`}
        aria-current={current === id ? "location" : undefined}
      >
        {label}
      </a>
    );
  });
}

export function Navigation() {
  const [current, setCurrent] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        !nav.current?.contains(target) &&
        !toggle.current?.contains(target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main section[id], footer[id]"),
    );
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
    <header
      className={scrolled || open ? "masthead solid" : "masthead"}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={(event) => {
          event.currentTarget.focus();
          setOpen(!open);
        }}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav
        ref={nav}
        id="primary-nav"
        aria-label="Primary"
        className={open ? "expanded" : ""}
        onClick={() => setOpen(false)}
      >
        <QuickLinks current={current} />
      </nav>
      <a className="btn header-call" href={`tel:${business.telephone}`}>
        <Phone aria-hidden /> {business.phone}
      </a>
    </header>
  );
}
