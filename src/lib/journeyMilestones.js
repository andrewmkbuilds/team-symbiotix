// The SYMBIOTIX season journey, as told on the Journey page.
//
// This is plain site content: edit the entries below to update the timeline.
// `done: true` marks a milestone the team has completed. Planned entries carry
// no date until one is confirmed.
export const SEASON_MILESTONES = [
  {
    id: 1,
    icon: "Users",
    title: "Team formed",
    date: "Aug 2026",
    desc: "The team came together and registered for the BIOGLOW™ 2026–2027 season under FIRST® CANOPY™.",
    done: true,
  },
  {
    id: 2,
    icon: "Leaf",
    title: "Season kickoff",
    date: "Aug 2026",
    desc: "We studied the season theme and read the official Robot Game Rulebook and scoresheet.",
    done: true,
  },
  {
    id: 3,
    icon: "Bot",
    title: "Robot build and coding",
    desc: "Building and programming the robot for the season's missions.",
    done: false,
  },
  {
    id: 4,
    icon: "FlaskConical",
    title: "Innovation Project: wildlife escape pathways",
    desc: "Developing the Smart Wildlife Escape Pathways concept and its prototype.",
    done: false,
  },
  {
    id: 5,
    icon: "Cpu",
    title: "Testing and iteration",
    desc: "Testing on the practice mat and iterating on attachments and code.",
    done: false,
  },
  {
    id: 6,
    icon: "Trophy",
    title: "Tournament",
    desc: "Presenting our work and running three official matches.",
    done: false,
  },
];

export const seasonProgress = (milestones) => {
  const done = milestones.filter((m) => m.done).length;
  return {
    doneCount: done,
    total: milestones.length,
    progress: milestones.length > 0 ? Math.round((done / milestones.length) * 100) : 0,
    nextUp: milestones.find((m) => !m.done)?.title?.split(" ")[0] || null,
  };
};