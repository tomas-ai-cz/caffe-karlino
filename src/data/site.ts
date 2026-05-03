export type Hours = {
  day: string;
  range: string;
};

export const site = {
  name: "Caffè Karlino",
  tagline: "Pravá italská káva v srdci Karlína",
  description:
    "Italská kavárna v pražském Karlíně. Klasické espresso bez kyselosti, brunch, prosecco a klid na práci nebo schůzku.",
  address: {
    street: "Sokolovská —",
    city: "Praha 8 — Karlín",
    zip: "186 00",
  },
  phone: "+420 ___ ___ ___",
  phoneHref: "tel:+420000000000",
  email: "rezervace@caffekarlino.cz",
  hours: [
    { day: "Pondělí", range: "Zavřeno" },
    { day: "Úterý — Pátek", range: "7:30 — 22:00" },
    { day: "Sobota", range: "8:00 — 22:00" },
    { day: "Neděle", range: "9:00 — 18:00" },
  ] as Hours[],
  // Pondělí (1) jako uzavřený den. JS Date.getDay(): 0=Ne, 1=Po, 2=Út…
  closedWeekdays: [1] as readonly number[],
  // Časové sloty pro rezervaci (každých 30 min v rámci otevírací doby).
  // Zjednodušení: stejné sloty pro všechny otevřené dny — drobné odchylky řeší obsluha.
  reservationSlots: [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ],
  coords: { lat: 50.0928, lng: 14.4495 },
  social: {
    instagram: "#",
    facebook: "#",
  },
  motto: "Un caffè e via!",
} as const;
