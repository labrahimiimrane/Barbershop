import type { Barber } from "./types";

export const BARBERS: Barber[] = [
  {
    id: "marco-vitale",
    name: "Marco Vitale",
    role: "Founder & Master Barber",
    bio: "Twenty years behind the chair, trained in classic Italian barbering.",
    specialties: ["Classic cuts", "Straight-razor shaves", "Pompadours"],
    image: "/images/barbers/marco-vitale.svg",
  },
  {
    id: "jay-okafor",
    name: "Jay Okafor",
    role: "Senior Barber",
    bio: "Known for razor-sharp fades and crisp line-ups.",
    specialties: ["Skin fades", "Line-ups", "Textured crops"],
    image: "/images/barbers/jay-okafor.svg",
  },
  {
    id: "luca-bern",
    name: "Luca Bern",
    role: "Barber & Beard Specialist",
    bio: "Obsessed with beard shape, symmetry, and grooming rituals.",
    specialties: ["Beard sculpting", "Hot towel treatments", "Scissor cuts"],
    image: "/images/barbers/luca-bern.svg",
  },
];
