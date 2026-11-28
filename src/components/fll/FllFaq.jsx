import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHeading from "@/components/SectionHeading";
import { SEASON_INFO } from "@/lib/bioglowData";

const FAQS = [
  {
    q: "What is FIRST® LEGO® League?",
    a: `A global programme where students take on one themed challenge each season. A team of up to ten students builds and codes an autonomous LEGO® robot, researches a real-world problem for the Innovation Project, and presents its work to judges at an event. This season runs the ${SEASON_INFO.name} challenge (${SEASON_INFO.season}) under the ${SEASON_INFO.umbrella} umbrella.`,
  },
  {
    q: "Which FLL programme is this team in, and what ages does it cover?",
    a: "SYMBIOTIX takes part in FIRST® LEGO® League Challenge, for students around 9–16 years old. FIRST® also runs Discover and Explore programmes for younger students.",
  },
  {
    q: "Who does the work — the students or the adults?",
    a: "The students. In the FLL model, students build the robot, write the programs, run the project, and give the presentations. Coaches and mentors guide the team, keep it safe, and handle logistics.",
  },
  {
    q: "How is the team judged at an event?",
    a: "In four areas, each worth 25% of a team's performance: Core Values, the Innovation Project, Robot Design, and the Robot Game. The Robot Game is three 2.5-minute matches, and only the best score counts.",
    links: [{ label: "Robot Game details", to: "/robot-game" }],
  },
  {
    q: "What does a season cost, and who pays for it?",
    a: "Season registration and event fees, the robot and its spare parts, travel to tournaments, and the materials for the Innovation Project and outreach. Sponsorship covers these — the sponsorship page sets out what each item pays for.",
    links: [{ label: "Sponsorship page", to: "/sponsors" }],
  },
  {
    q: "How much time does the season take?",
    a: "The challenge is released in August and the season ends at the tournaments that follow, with regular team meetings and extra sessions before an event. The team's own timetable is on the Journey page.",
    links: [{ label: "Journey page", to: "/journey" }],
  },
  {
    q: "Does a student need robotics or coding experience?",
    a: "No. The programme is designed for teams starting from nothing — learning the skills is the point of taking part.",
  },
  {
    q: "How can parents help?",
    a: "Transport, hosting a meeting, or advice from your own field are what a team usually needs. A message through the contact page reaches the team directly.",
    links: [{ label: "Contact page", to: "/contact" }],
  },
  {
    q: "Is the team run by FIRST® or LEGO®?",
    a: "No. SYMBIOTIX is an independent team taking part in the programme. FIRST® and the LEGO® Group do not run, sponsor, or endorse this team or this website.",
  },
];

/** Plain answers about FLL for parents, mentors, and sponsors. */
export default function FllFaq() {
  return (
    <section id="faq" className="bg-secondary/40 py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          label="Questions"
          title="What is FLL?"
          subtitle="From the official programme rules and this team's arrangements."
        />

        <Accordion type="single" collapsible className="mt-8">
          {FAQS.map((item, index) => (
            <AccordionItem key={item.q} value={`fll-faq-${index}`}>
              <AccordionTrigger className="text-left font-heading text-base font-semibold text-primary">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
                {item.links && (
                  <div className="mt-3 flex flex-wrap gap-4">
                    {item.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-primary"
                      >
                        {link.label} <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}