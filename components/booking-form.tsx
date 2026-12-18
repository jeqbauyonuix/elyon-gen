import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { eventTypes, services } from "@/lib/business";
import { inquirySchema, prepareInquiry, type Inquiry } from "@/lib/inquiry";
import styles from "./booking.module.css";

type Field = {
  name: keyof Inquiry;
  label: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  options?: readonly string[];
};

const fields: Field[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Contact number",
    type: "tel",
    autoComplete: "tel",
    optional: true,
  },
  { name: "event", label: "Event type", options: eventTypes },
  { name: "date", label: "Event date", type: "date" },
  { name: "time", label: "Start time (PHT)", type: "time", optional: true },
  { name: "venue", label: "Venue or city" },
  { name: "guests", label: "Estimated guests", optional: true },
  { name: "service", label: "Preferred service", options: services },
  { name: "details", label: "Additional requests", optional: true },
];

export default function BookingForm({ minDate }: { minDate: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inquiry>({
    resolver: zodResolver(inquirySchema),
  });
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");

  async function copy(data: Inquiry) {
    const { text } = prepareInquiry(data);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setManual("");
    } catch {
      setCopied(false);
      setManual(text);
    }
  }

  return (
    <form
      noValidate
      className={styles.form}
      onSubmit={handleSubmit((data) => {
        window.location.assign(prepareInquiry(data).mailto);
      })}
      onChange={() => {
        setCopied(false);
        setManual("");
      }}
    >
      <div className={styles.fields}>
        {fields.map(
          ({ name, label, optional, type, autoComplete, options }) => {
            const error = errors[name];
            const input = {
              ...register(name),
              id: `booking-${name}`,
              required: !optional,
              "aria-invalid": !!error,
              "aria-describedby": error ? `error-${name}` : undefined,
            };

            return (
              <div
                key={name}
                className={
                  name === "service" || name === "details"
                    ? styles.wide
                    : undefined
                }
              >
                <label htmlFor={input.id}>
                  {label}
                  {optional && <span> (optional)</span>}
                </label>
                {options ? (
                  <div className={styles.select}>
                    <select {...input}>
                      <option value="">
                        Select a {name === "event" ? "type" : "service"}
                      </option>
                      {options.map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} aria-hidden />
                  </div>
                ) : name === "details" ? (
                  <textarea {...input} rows={2} />
                ) : (
                  <input
                    {...input}
                    type={type}
                    autoComplete={autoComplete}
                    min={type === "date" ? minDate : undefined}
                    inputMode={name === "guests" ? "numeric" : undefined}
                  />
                )}
                {error && (
                  <p id={input["aria-describedby"]} className={styles.error}>
                    {error.message}
                  </p>
                )}
              </div>
            );
          },
        )}
      </div>
      <p role="status">
        {copied
          ? "Email address and inquiry copied. Paste them into a new email to review and send."
          : "Your email app will open so you can review and send the inquiry. If it doesn’t open, copy the address and details instead."}
      </p>
      <div className={styles.actions}>
        <button type="submit">
          <Mail size={18} aria-hidden /> Send Booking Inquiry
        </button>
        <button type="button" onClick={handleSubmit(copy)}>
          <Copy size={17} aria-hidden /> Copy details
        </button>
      </div>
      {manual && (
        <div className={styles.manual}>
          <label htmlFor="manual-copy">
            Copy the address and inquiry below.
          </label>
          <textarea
            id="manual-copy"
            readOnly
            value={manual}
            rows={5}
            autoFocus
            onFocus={(event) => event.target.select()}
          />
        </div>
      )}
    </form>
  );
}
