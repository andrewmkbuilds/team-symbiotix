// Sponsorship page content.
//
// Package names and amounts are fixed by the team: Bronze AED 1,000,
// Silver AED 2,500, Gold AED 3,000, Platinum AED 5,000 — the only ones the
// site may show. Every benefit below is subject to written agreement, availability,
// team approval, relevant competition rules and production constraints.
//
// Nothing here may describe support as already received: these are options to
// discuss, never claims of donations, purchases or completed milestones.

export const MOTTO = "Connected by Nature. Driven by Innovation.";

export const SUPPORT_TYPE_OPTIONS = ["Financial", "In-Kind", "Combination"];

export const PACKAGE_OPTIONS = ["Bronze", "Silver", "Gold", "Platinum", "Custom Partnership"];

export const IN_KIND_EXAMPLES = [
  "Robotics kits, LEGO® Technic components and compatible robotics equipment.",
  "ESP32 development boards, sensors, circuit components, breadboards, wires and electronic modules.",
  "Coding tools, software access and educational technology.",
  "Prototype materials, building supplies, fabrication and workshop resources.",
  "Printing services, stickers, team merchandise, uniforms, banners and posters.",
  "Engineering mentorship, technical advice or access to relevant facilities, where agreed.",
];

export const FINANCIAL_USES = [
  "Robotics equipment, replacement parts and robot development.",
  "Sensors, microcontrollers, electronics and circuit components.",
  "Physical prototypes, experiments and engineering materials.",
  "Innovation Project research, testing and documentation.",
  "Core value posters, banners, team uniforms and eligible merchandise.",
  "Printing, presentation materials and approved competition-related expenses.",
];

export const SPONSOR_BENEFITS = [
  {
    title: "Logo placement",
    text: "Recognition on agreed core value posters, presentation materials, banners and approved displays.",
  },
  {
    title: "Merchandise recognition",
    text: "Sponsor logos on eligible team merchandise purchased or produced with sponsorship funding, where practical and agreed.",
  },
  {
    title: "Website visibility",
    text: "Sponsor logo and acknowledgement on our website, with placement based on the selected package.",
  },
  {
    title: "Competition display",
    text: "Logo placement on eligible robot displays, pit displays or other competition materials, where permitted.",
  },
  {
    title: "Social media recognition",
    text: "Sponsor mentions, dedicated posts or agreed promotional content on available team channels.",
  },
  {
    title: "Project portfolio",
    text: "Recognition in our project portfolio and sponsorship acknowledgements.",
  },
  {
    title: "Progress updates",
    text: "Updates on agreed milestones, engineering development and the use of sponsorship support.",
  },
  {
    title: "Certificate of appreciation",
    text: "A digital or printed acknowledgement of your support.",
  },
];

export const BENEFIT_CONDITIONS = [
  "Logo placement depends on the package, the contribution, available space, the production schedule and applicable competition rules.",
  "We obtain sponsor approval before using a logo.",
  "We do not promise sales, audience reach, impressions, media coverage or guaranteed advertising results.",
  "Sponsorship does not imply that a sponsor endorses our scientific claims or project results.",
  "Benefits outside the selected package are agreed in writing before they are delivered.",
];

export const TIERS = [
  {
    id: "bronze",
    name: "Bronze",
    amount: "AED 1,000",
    tagline: "Support the foundations of our journey.",
    summary:
      "An accessible entry-level partnership helping support essential robotics resources, materials and project development.",
    includes:
      "Includes basic sponsor acknowledgement, agreed entry-level logo recognition, a website listing, a certificate of appreciation and the applicable Bronze benefits.",
    featured: false,
  },
  {
    id: "silver",
    name: "Silver",
    amount: "AED 2,500",
    tagline: "Power our technology and engineering.",
    summary:
      "For partners supporting robotics equipment, electronics, coding and prototyping.",
    includes:
      "Includes all Bronze benefits, plus additional agreed brand placement and sponsor recognition.",
    featured: false,
  },
  {
    id: "gold",
    name: "Gold",
    amount: "AED 3,000",
    tagline: "Advance engineering and innovation.",
    summary:
      "For partners providing substantial support to our engineering work, robot development, testing and Innovation Project research.",
    includes:
      "Includes all Silver benefits, plus more prominent logo recognition, a dedicated social media post and additional agreed promotional opportunities.",
    featured: false,
  },
  {
    id: "platinum",
    name: "Platinum",
    amount: "AED 5,000",
    tagline: "Become a leading partner in our journey.",
    summary:
      "Our highest sponsorship tier, designed for partners providing significant financial or in-kind support.",
    includes:
      "Includes all Gold benefits, plus the strongest agreed brand visibility, featured website recognition, enhanced promotional opportunities and regular milestone updates.",
    featured: true,
  },
];

// Cumulative comparison: every tier includes the benefits of the tier before it.
export const PACKAGE_MATRIX = [
  {
    benefit: "Contribution",
    values: ["AED 1,000", "AED 2,500", "AED 3,000", "AED 5,000"],
  },
  {
    benefit: "Website logo",
    values: ["Sponsor listing", "Standard placement", "Prominent placement", "Featured placement"],
  },
  {
    benefit: "Robot or competition display",
    values: [
      "—",
      "Small logo, where permitted",
      "Medium logo, where permitted",
      "Prominent placement, where permitted",
    ],
  },
  {
    benefit: "Pit display",
    values: ["—", "Standard acknowledgement", "Prominent logo", "Featured logo"],
  },
  {
    benefit: "Social media",
    values: ["Thank-you mention", "Sponsor mention", "Dedicated post", "Agreed promotional campaign"],
  },
  {
    benefit: "Core value posters and banners",
    values: ["Acknowledgement", "Logo placement", "Prominent placement", "Featured placement"],
  },
  {
    benefit: "Eligible merchandise",
    values: ["—", "Where practical", "Agreed items", "Priority agreed placement"],
  },
  {
    benefit: "Team uniform logo",
    values: [
      "—",
      "Subject to design and rules",
      "Subject to design and rules",
      "Subject to design and rules",
    ],
  },
  {
    benefit: "Project portfolio",
    values: ["Logo listing", "Logo placement", "Prominent placement", "Featured placement"],
  },
  {
    benefit: "Certificate of appreciation",
    values: ["Yes", "Yes", "Yes", "Yes"],
  },
  {
    benefit: "Sponsor updates",
    values: ["Periodic", "Regular", "Regular milestone updates", "Regular milestone updates and agreed review"],
  },
  {
    benefit: "Custom promotional content",
    values: ["—", "—", "One agreed item", "Expanded agreed content"],
  },
];

export const FLEXIBILITY_OPTIONS = [
  "Financial sponsorship.",
  "In-kind equipment and materials.",
  "Combined financial and in-kind support.",
  "Custom arrangements based on specific project needs.",
];

export const PACKAGE_NOTE =
  "All partnership benefits are subject to written agreement, availability, team approval, relevant competition rules and practical production constraints.";

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discuss",
    text: "We understand the sponsor's goals and identify the support our team needs.",
  },
  {
    step: "02",
    title: "Agree",
    text: "We agree the contribution, its intended use, package benefits, timeline, logo placement and reporting arrangements. The agreement is documented before funds are spent or commitments are made.",
  },
  {
    step: "03",
    title: "Build and update",
    text: "We share progress at agreed milestones — such as equipment acquisition, prototype development, robot improvements, testing and project presentations — with photographs and concise explanations where appropriate.",
  },
  {
    step: "04",
    title: "Report and thank",
    text: "We summarise the support received, its agreed use, completed milestones and the sponsor recognition delivered. Receipts or spending summaries may be shared where appropriate and consistent with the agreement.",
  },
];

export const WORKFLOW_STAGES = [
  {
    id: "support",
    title: "Support",
    text: "Financial contributions, equipment, materials or expertise agreed with the sponsor before anything is spent or committed.",
    items: ["Financial support covers approved expenses according to the agreed budget."],
  },
  {
    id: "equipment",
    title: "Equipment & materials",
    text: "The resources that make building and measuring possible arrive and are recorded against the agreement.",
    items: [
      "Robotics equipment supports robot development and mechanism testing.",
      "Sensors and electronics support environmental measurement experiments for our Innovation Project.",
    ],
  },
  {
    id: "design",
    title: "Design & build",
    text: "Engineering work in the workshop: mechanisms, circuits and code for the robot and the prototype.",
    items: ["Prototype materials help us build, assess and improve physical designs."],
  },
  {
    id: "test",
    title: "Test & improve",
    text: "Repeat runs on the field and on the prototype, comparing results and refining what does not work yet.",
    items: ["Testing follows documented methods so results can be checked rather than assumed."],
  },
  {
    id: "share",
    title: "Present & share",
    text: "Displays, presentations and project documentation that explain our work to judges, schools and partners.",
    items: [
      "Printing and merchandise support help prepare team displays and recognise partners.",
    ],
  },
];

export const WORKFLOW_NOTE =
  "This shows how support is used, not a record of completed work. We describe progress only once the team has confirmed it.";