import Image from "next/image";

export function Wordmark() {
  return (
    <span className="wordmark">
      <Image
        src="/images/logo.webp"
        alt=""
        width={360}
        height={373}
        unoptimized
        loading="eager"
      />
      <span>
        Elyon Gen <span>Lights and Sounds Rental</span>
      </span>
    </span>
  );
}

export function Brand() {
  return (
    <a href="#home">
      <Wordmark />
      <span className="sr-only"> home</span>
    </a>
  );
}
