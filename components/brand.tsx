import { business } from "@/lib/business";

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label={business.name + " home"}>
      <svg viewBox="0 0 720 748" fill="currentColor" aria-hidden="true">
        <path d="M5 399C-17 175 138 5 361 5Q533 4 638 122L564 187Q487 103 359 103C205 103 96 224 107 395Q54 393 5 399ZM405 391H717C702 589 577 712 394 743Q399 700 390 650Q547 633 603 479H405Z" />
        <path
          className="text-leaf"
          d="M8 423C189 398 364 459 372 744L359 743C337 622 258 550 162 539C265 572 319 661 333 742C167 726 33 605 8 423Z"
        />
        <path
          d="M399 295L446 342M491 255V320M538 343L584 295"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          className="text-leaf"
        />
      </svg>
      <span>
        Elyon Gen <span>Lights and Sounds Rental</span>
      </span>
    </a>
  );
}
