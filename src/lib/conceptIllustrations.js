// Concept illustrations used across the SYMBIOTIX site.
// Every image here is AI-generated concept artwork — not a photograph of the team,
// our robot, or any real field site. Real photos replace these as the season goes on.

import { VISUALS } from "@/lib/visuals";

// Robot build illustrations (kept) — local concept artwork.
const CHASSIS = "/images/illustration-chassis.png";
const ATTACHMENT = "/images/illustration-attachment.png";
const TEST_BENCH = "/images/illustration-test-bench.png";
const PRACTICE_MAT = "/images/illustration-practice-mat.png";
const PRESENTATION = "/images/illustration-presentation.png";

export const GALLERY_ILLUSTRATIONS = [
  { url: VISUALS.floodEcosystem, title: "Flood-prone forest ecosystem — concept", categories: ["Project Research", "Prototypes"] },
  { url: VISUALS.wildlifePathway, title: "Wildlife moving toward safe ground — concept", categories: ["Project Research", "Prototypes"] },
  { url: VISUALS.glowingPath, title: "Glowing escape pathway markers — concept", categories: ["Prototypes"] },
  { url: VISUALS.waterSensor, title: "Water-level sensor detecting rising floodwater — concept", categories: ["Prototypes"] },
  { url: VISUALS.soilProtection, title: "Soil and vegetation protection — concept", categories: ["Project Research", "Prototypes"] },
  { url: VISUALS.seedCapsules, title: "Biodegradable seed capsules for restoration — concept", categories: ["Project Research", "Prototypes"] },
  { url: CHASSIS, title: "Robot chassis concept", categories: ["Robot Building"] },
  { url: ATTACHMENT, title: "Attachment mechanism concept", categories: ["Robot Building"] },
  { url: TEST_BENCH, title: "Sensors, code and the testing bench", categories: ["Robot Building", "Prototypes"] },
  { url: PRACTICE_MAT, title: "Mission practice table", categories: ["Competition", "Prototypes"] },
  { url: PRESENTATION, title: "Presenting our project to the judges", categories: ["Competition"] },
];

export const illustrationsFor = (category) =>
  GALLERY_ILLUSTRATIONS.filter((item) => item.categories.includes(category));

export const BUILD_ILLUSTRATIONS = [
  { url: CHASSIS, caption: "Chassis and drive base concept" },
  { url: ATTACHMENT, caption: "Attachment mechanism concept" },
  { url: TEST_BENCH, caption: "Sensors, code and testing bench" },
  { url: PRACTICE_MAT, caption: "Mission practice table" },
];

export const JOURNEY_CONCEPT_PHOTOS = [
  { id: 1, url: VISUALS.floodEcosystem, caption: "Concept illustration — a flood-prone forest ecosystem beside a rising river", location: "", date: "" },
  { id: 2, url: VISUALS.wildlifePathway, caption: "Concept illustration — wildlife moving toward elevated safe ground", location: "", date: "" },
  { id: 3, url: VISUALS.glowingPath, caption: "Concept illustration — low-intensity glowing escape pathway markers", location: "", date: "" },
  { id: 4, url: VISUALS.waterSensor, caption: "Concept illustration — a water-level sensor detecting rising floodwater", location: "", date: "" },
  { id: 5, url: VISUALS.soilProtection, caption: "Concept illustration — native roots and barriers protecting soil", location: "", date: "" },
  { id: 6, url: VISUALS.seedCapsules, caption: "Concept illustration — biodegradable seed capsules supporting restoration", location: "", date: "" },
];

export const MEMBER_AVATARS = [
  "/images/avatar-1.png",
  "/images/avatar-2.png",
  "/images/avatar-3.png",
  "/images/avatar-4.png",
];

export const avatarFor = (index) => MEMBER_AVATARS[index % MEMBER_AVATARS.length];