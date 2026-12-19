"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business } from "@/lib/business";
import { activeSection, type PageLayout } from "@/lib/navigation";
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
    const sections = document.querySelectorAll<HTMLElement>(
      "main section[id], footer[id]",
    );
    let layout: PageLayout;

    function update() {
      const y = window.scrollY;
      setCurrent(activeSection(layout, y, window.location.hash));
      setScrolled(y > 32);
    }

    function measure() {
      const root = document.documentElement;
      layout = {
        sections: Array.from(sections, ({ id, offsetTop }) => ({
          id,
          top: offsetTop,
        })),
        width: innerWidth,
        height: innerHeight,
        header: parseFloat(getComputedStyle(root).scrollPaddingTop) || 0,
        scrollHeight: root.scrollHeight,
      };
      update();
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", measure);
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
