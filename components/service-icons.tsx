const teal = "#07474a";
const green = "#6bb435";

export function SpotlightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="82"
      height="54"
      viewBox="0 0 82 54"
      fill="none"
      stroke={teal}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 27v24m-9 0 9-16 9 16M30 35h4" />
      <path fill={teal} d="m35 15-8 3q-4 1-3 6l1 3q1 2 4 1l11-2Z" />
      <path d="m34 15 4-9 10 1 5 18-11 5-3-4Zm18-5 2 8" />
      <path d="m58 8 6-6m-2 13 9-3m-9 9 9 3" stroke={green} strokeWidth="2.2" />
    </svg>
  );
}

export function SpeakerIcon() {
  return (
    <svg
      aria-hidden="true"
      width="82"
      height="54"
      viewBox="0 0 82 54"
      fill="none"
      stroke={teal}
      strokeWidth="2.8"
    >
      <rect x="20.5" y="4.5" width="32.5" height="46" rx="2.5" />
      <circle cx="36.5" cy="15" r="4.5" />
      <circle cx="36.5" cy="35.5" r="9" />
      <circle cx="36.5" cy="35.5" r="2.7" stroke="none" fill={green} />
      <path
        d="M61 21.5q4 6 0 12m5-16q7 10 0 20m5-24q10 14 0 28"
        stroke={green}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StageIcon() {
  return (
    <svg
      aria-hidden="true"
      width="82"
      height="54"
      viewBox="0 0 82 54"
      fill="none"
      stroke={teal}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="stage-beams" x2="0" y2="1">
          <stop stopColor={green} />
          <stop offset="1" stopColor={green} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M2.5 49V7.5h77V49m-77-31h77M2.5 43l6-6m71 6-6-7" />
      <path d="M2.5 7.5 11 18 20 7.5 30 18 41 7.5 52 18 62 7.5 71 18 79.5 7.5" />
      <path d="M20 18v6m21-6v6m21-6v6" strokeWidth="4" />
      <g fill={teal} stroke="none">
        <rect x="15.5" y="22" width="9" height="8" rx="2.5" />
        <rect x="36.5" y="22" width="9" height="8" rx="2.5" />
        <rect x="57.5" y="22" width="9" height="8" rx="2.5" />
      </g>
      <g stroke="url(#stage-beams)" strokeWidth="2">
        <path d="m17 34-5 14m12-14 5 14m8-15-5 13m13-13 5 13m8-12-5 14m12-14 5 14" />
        <path
          fill="url(#stage-beams)"
          opacity=".4"
          stroke="none"
          d="m20 29-7 20h14Zm21 0-7 20h14Zm21 0-7 20h14Z"
        />
      </g>
    </svg>
  );
}

export function SupportIcon() {
  return (
    <svg
      aria-hidden="true"
      width="82"
      height="54"
      viewBox="0 0 82 54"
      fill={teal}
    >
      <path
        d="M24 24v-2a17 17 0 0 1 34 0v15q0 10-13 10"
        stroke={teal}
        strokeWidth="3"
        fill="none"
      />
      <path d="M26 21h-2q-7 0-7 7v3q0 6 7 6h2Zm30 0h2q7 0 7 7v3q0 6-7 6h-2Z" />
      <rect x="36" y="44" width="10" height="6.5" rx="3" />
    </svg>
  );
}

const benefitIcon = {
  "aria-hidden": true,
  width: 82,
  height: 54,
  viewBox: "0 0 82 54",
  fill: "none",
  stroke: teal,
  strokeWidth: 2.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function SetupIcon() {
  return (
    <svg {...benefitIcon}>
      <rect x="15" y="5" width="52" height="44" rx="4" />
      <path d="M27 13v6m0 8v14m14-28v17m0 8v3m14-28v9m0 8v11" />
      <g fill={green} stroke="none">
        <rect x="22" y="19" width="10" height="8" rx="2" />
        <rect x="36" y="30" width="10" height="8" rx="2" />
        <rect x="50" y="22" width="10" height="8" rx="2" />
      </g>
    </svg>
  );
}

export function TeamIcon() {
  return (
    <svg {...benefitIcon}>
      <g stroke={green} strokeWidth="2.2">
        <path d="M26 12a7 7 0 1 0 1 12m29-12a7 7 0 1 1-1 12M22 32q-12 0-12 13h7m43-13q12 0 12 13h-7" />
      </g>
      <circle cx="41" cy="14" r="9" />
      <path d="M24 49v-3a17 16 0 0 1 34 0v3Z" />
    </svg>
  );
}

export function WaveformIcon() {
  return (
    <svg {...benefitIcon} strokeWidth="3.5">
      <path d="M9 24v6m8-14v22m8-28v34m8-24v14m16-19v24m8-29v34m8-25v16m8-11v6" />
      <path d="M41 4v46" stroke={green} />
    </svg>
  );
}

export function LightingIcon() {
  return (
    <svg {...benefitIcon}>
      <path d="M21 17v5a20 17 0 0 0 40 0v-5M41 39v10m-12 0h24" />
      <circle cx="41" cy="19" r="15" />
      <g fill={green} stroke="none">
        <circle cx="41" cy="19" r="3" />
        <circle cx="33" cy="19" r="2.5" />
        <circle cx="49" cy="19" r="2.5" />
        <circle cx="37" cy="12" r="2.5" />
        <circle cx="45" cy="12" r="2.5" />
        <circle cx="37" cy="26" r="2.5" />
        <circle cx="45" cy="26" r="2.5" />
      </g>
      <path
        d="m16 11-6-5m5 14H6m10 9-6 5m56-23 6-5m-5 14h9m-10 9 6 5"
        stroke={green}
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function ExecutionIcon() {
  return (
    <svg {...benefitIcon}>
      <rect x="16" y="9" width="50" height="41" rx="4" />
      <path d="M16 20h50M28 4v10M54 4v10" />
      <path d="m31 34 7 7 13-13" stroke={green} strokeWidth="3.5" />
    </svg>
  );
}
