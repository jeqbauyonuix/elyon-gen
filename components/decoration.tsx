export function HeroLeaf() {
  return (
    <svg className="hero-leaf" viewBox="0 0 210 152" aria-hidden="true">
      <defs>
        <filter id="logo-ink">
          <feColorMatrix
            result="ink"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -2 1.8 0"
          />
          <feComposite in="SourceGraphic" in2="ink" operator="in" />
        </filter>
        <linearGradient id="leaf" x1="0" y1="0" x2=".45" y2=".8">
          <stop stopColor="#74b353" stopOpacity=".69" />
          <stop offset="1" stopColor="#deeed8" stopOpacity=".14" />
        </linearGradient>
        <linearGradient id="leaf-tip">
          <stop stopColor="#80ba69" stopOpacity=".45" />
          <stop offset="1" stopColor="#4c8c39" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#leaf)"
        d="M0 151V82C28 36 85 23 120 28Q51 15 5 70C61-34 153-2 208 38 109 45 78 102 0 151Z"
      />
      <path
        fill="url(#leaf-tip)"
        d="M15 60Q58 26 120 28Q60 17 11 64C61-34 153-2 208 38Q154 45 100 76Q58 77 15 60Z"
      />
    </svg>
  );
}

export function EquipmentWave() {
  return (
    <svg
      className="wave"
      viewBox="0 0 724 150"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbon" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#90c57f" stopOpacity=".34" />
          <stop offset=".36" stopColor="white" stopOpacity="0" />
          <stop offset=".65" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#9bce82" stopOpacity=".66" />
        </linearGradient>
      </defs>
      <path
        fill="var(--color-soft)"
        d="M0 82C82 45 87 2 184 33S493 98 633 34Q694 6 724 2V151H0Z"
      />
      <path
        fill="url(#ribbon)"
        d="M0 82C93-9 146 59 309 72S540 74 641 32Q697 6 724 4V59C513 208 169 18 0 130Z"
      />
      <path
        fill="url(#leaf-tip)"
        opacity=".78"
        d="M0 105Q48 52 123 92C81 102 70 151 0 150V134Q25 103 65 96Q31 99 0 121Z"
      />
    </svg>
  );
}

export function BookingBackground() {
  return (
    <svg
      className="booking-art"
      viewBox="0 0 724 304"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="teal" x1=".32" y1="0" x2=".62" y2="1">
          <stop stopColor="#439c8a" />
          <stop offset=".38" stopColor="#105451" />
          <stop offset=".8" stopColor="#064042" />
          <stop offset="1" stopColor="#146359" />
        </linearGradient>
        <linearGradient id="ridge" x1=".35" y1=".25" x2="1" y2=".6">
          <stop stopColor="#76ba94" />
          <stop offset="1" stopColor="#0a5051" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="#b3e950" stopOpacity=".52" />
          <stop offset="1" stopColor="#67c859" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lime" x1=".22" y1=".15" x2=".6" y2=".6">
          <stop stopColor="#e0ffa5" />
          <stop offset=".6" stopColor="#7aba60" />
          <stop offset="1" stopColor="#337e5e" />
        </linearGradient>
      </defs>
      <path fill="url(#ridge)" d="M530 72C594 55 629-2 724 1V110Z" />
      <path
        fill="url(#teal)"
        d="M0 91C107 55 417 119 546 69Q629 41 724 50V304H0Z"
      />
      <g className="booking-leaf">
        <path
          fill="url(#ridge)"
          opacity=".52"
          d="M405 304C490 274 520 188 724 250V304Z"
        />
        <ellipse cx="606" cy="197" rx="158" ry="99" fill="url(#glow)" />
        <path
          fill="url(#lime)"
          d="M518 188C625 166 702 206 724 304H714Q694 250 618 225Q677 255 700 304H626C585 286 561 221 518 188Z"
        />
        <g stroke="#faffcf" strokeLinecap="round" fill="none" className="shine">
          <path d="M518 188Q600 172 652 202" strokeWidth="2" />
          <path
            d="M622 152L638 169M656 137V163M674 169L690 152"
            strokeWidth="6"
          />
        </g>
      </g>
    </svg>
  );
}
