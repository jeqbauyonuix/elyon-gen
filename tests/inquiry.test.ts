import assert from "node:assert/strict";
import test from "node:test";
import {
  business,
  eventTypes,
  services,
  todayInManila,
} from "../lib/business.ts";
import { inquirySchema, prepareInquiry } from "../lib/inquiry.ts";

const inquiry = {
  name: "  María Santos  ",
  email: "maria+event@example.com",
  phone: "+63 917 123 4567",
  event: eventTypes[0],
  date: "2099-11-05",
  time: "18:30",
  venue: "Hall #3 & Garden",
  guests: "120",
  service: services[0],
  details: "Music + announcements\nAny travel fees? &cc=extra@example.com",
};

test("the mail app and manual fallback receive the same complete inquiry", () => {
  const data = inquirySchema.parse(inquiry);
  const { mailto, text } = prepareInquiry(data);
  const url = new URL(mailto);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, business.email);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  const subject = url.searchParams.get("subject");
  const body = url.searchParams.get("body");
  assert.equal(subject, `Booking inquiry - ${data.event} on ${data.date}`);
  assert.ok(body);
  for (const value of Object.values(data)) {
    assert.ok(body.includes(value.replaceAll("\n", "\r\n")));
  }
  assert.equal(text, `To: ${business.email}\nSubject: ${subject}\n\n${body}`);
});

test("optional fields can be blank and today's date is accepted", () => {
  const data = inquirySchema.parse({
    ...inquiry,
    date: todayInManila(),
    phone: "",
    guests: "",
    time: "",
    details: "",
  });
  assert.equal(data.name, "María Santos");
  assert.doesNotMatch(
    prepareInquiry(data).text,
    /undefined|Additional requests/,
  );
});

test("incomplete, invalid, past, and out-of-list values are rejected", () => {
  for (const invalid of [
    { name: " " },
    { email: "bad" },
    { venue: " " },
    { date: "" },
    { date: "2000-01-01" },
    { date: "2099-02-29" },
    { time: "25:01" },
    { guests: "0" },
    { guests: "1.5" },
    { phone: "(123)-" },
    { service: "" },
    { event: "Wedding\r\nBcc: other@example.com" },
  ]) {
    assert.equal(
      inquirySchema.safeParse({ ...inquiry, ...invalid }).success,
      false,
    );
  }
});
