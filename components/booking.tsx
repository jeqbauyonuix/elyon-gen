"use client";

import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { todayInManila } from "@/lib/business";
import BookingForm from "./booking-form";
import styles from "./booking.module.css";

const BookingContext = createContext<(() => void) | null>(null);

export function BookButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const open = useContext(BookingContext);
  if (!open) throw new Error("BookButton needs a BookingProvider.");
  return (
    <button
      type="button"
      className={className}
      onClick={open}
      aria-haspopup="dialog"
    >
      {children}
    </button>
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [minDate, setMinDate] = useState<string>();

  function open() {
    setMinDate(todayInManila());
    dialog.current?.showModal();
  }

  return (
    <BookingContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="booking-title"
        className={styles.dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.header}>
          <h2 id="booking-title">Booking inquiry</h2>
          <button
            type="button"
            aria-label="Close booking form"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden />
          </button>
        </div>
        {minDate && <BookingForm minDate={minDate} />}
      </dialog>
    </BookingContext.Provider>
  );
}
