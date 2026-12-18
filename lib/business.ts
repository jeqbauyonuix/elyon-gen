const facebookId = "61590257473408";

export const business = {
  name: "Elyon Gen Lights and Sounds Rental",
  email: "elyongen.lightsandsoundsrental@gmail.com",
  phone: "0919 376 7898",
  telephone: "+639193767898",
  city: "Imus",
  province: "Cavite",
  postalCode: "4103",
  facebook: `https://www.facebook.com/profile.php?id=${facebookId}`,
  messenger: `https://m.me/${facebookId}`,
  reel: "https://www.facebook.com/reel/1724102292719837/",
};

export const location = `${business.city}, ${business.province}`;

export const services = [
  "Lights and sounds",
  "Sound system only",
  "Event lighting only",
  "Help me choose",
] as const;

export const eventTypes = [
  "Birthday",
  "Wedding",
  "Debut",
  "Corporate event",
  "Church event",
  "Program",
  "Celebration",
  "Other",
] as const;

export function todayInManila() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Manila",
  }).format(new Date());
}
