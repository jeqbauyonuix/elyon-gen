import { z } from "zod";
import { business, eventTypes, services, todayInManila } from "./business.ts";

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your full name.").max(100),
  email: z
    .string()
    .trim()
    .max(254, "Enter a shorter email address.")
    .pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(32, "Enter a shorter phone number.")
    .refine(
      (phone) =>
        !phone ||
        (/^\+?[\d ()-]+$/.test(phone) &&
          /^\d{7,15}$/.test(phone.replace(/\D/g, ""))),
      "Enter a phone number with 7 to 15 digits.",
    ),
  event: z.enum(eventTypes, { error: "Choose an event type." }),
  date: z.iso
    .date("Choose an event date.")
    .refine(
      (date) => date >= todayInManila(),
      "Choose today or a future date.",
    ),
  time: z.union([z.literal(""), z.iso.time({ precision: -1 })]),
  venue: z.string().trim().min(1, "Enter a venue or city.").max(160),
  guests: z
    .string()
    .trim()
    .max(9, "Check your estimated guest count.")
    .regex(/^(?:[1-9]\d*)?$/, "Enter a whole number greater than zero."),
  service: z.enum(services, { error: "Choose a service or ask us to help." }),
  details: z.string().trim().max(600, "Keep your message to 600 characters."),
});

export type Inquiry = z.infer<typeof inquirySchema>;

export function prepareInquiry(data: Inquiry) {
  const subject = `Booking inquiry - ${data.event} on ${data.date}`;
  const body = [
    "Hello Elyon Gen,",
    "",
    "Could you check availability and send me package options and a quote for this event?",
    "",
    `Event: ${data.event}`,
    `Date: ${data.date}`,
    `Start time: ${data.time ? data.time + " (Philippine time)" : "To be decided"}`,
    `Venue or city: ${data.venue}`,
    `Estimated guests: ${data.guests || "To be decided"}`,
    `Preferred service: ${data.service}`,
    ...(data.details ? ["", "Additional requests:", data.details] : []),
    "",
    "Thank you,",
    data.name,
    data.email,
    ...(data.phone ? [data.phone] : []),
  ]
    .join("\n")
    .replace(/\r?\n/g, "\r\n")
    .toWellFormed();

  return {
    mailto: `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `To: ${business.email}\nSubject: ${subject}\n\n${body}`,
  };
}
