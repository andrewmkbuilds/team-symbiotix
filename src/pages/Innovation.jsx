import InnovationHero from "@/components/sections/InnovationHero";
import Problem from "@/components/sections/Problem";
import WildlifeImpact from "@/components/innovation/WildlifeImpact";
import VegetationImpact from "@/components/innovation/VegetationImpact";
import Science from "@/components/sections/Science";
import HowItWorks from "@/components/sections/HowItWorks";
import SolutionComponents from "@/components/innovation/SolutionComponents";
import EcosystemDiagram from "@/components/innovation/EcosystemDiagram";
import ProjectRoadmap from "@/components/innovation/ProjectRoadmap";
import ProjectRecord from "@/components/innovation/ProjectRecord";
import ConsoleCta from "@/components/innovation/ConsoleCta";
import VisualData from "@/components/sections/VisualData";
import Workflow from "@/components/sections/Workflow";
import ExpectedImpact from "@/components/innovation/ExpectedImpact";
import FutureTesting from "@/components/innovation/FutureTesting";
import ResearchNotes from "@/components/innovation/ResearchNotes";
import MonitoringSitesSection from "@/components/monitoring/MonitoringSitesSection";
import { DEFAULT_INPUTS, computeRisk } from "@/lib/wildlifeFlood";

/**
 * The Innovation Project page: Smart Wildlife Escape Pathways and Ecosystem
 * Protection During Flash Floods. The system first, then the record, then a link
 * to the standalone live console, then the fieldwork.
 */
export default function Innovation() {
  // VisualData renders illustrative charts from the default simulation inputs.
  // The interactive controls used to live here; the full console now runs on its
  // own /live-console route (see <ConsoleCta />).
  const inputs = DEFAULT_INPUTS;
  const result = computeRisk(DEFAULT_INPUTS);

  return (
    <div>
      <InnovationHero />
      <Problem />
      <WildlifeImpact />
      <VegetationImpact />
      <Science />
      <HowItWorks />
      <SolutionComponents />
      <ProjectRoadmap />
      <EcosystemDiagram />
      <ProjectRecord />
      <ConsoleCta />
      <VisualData result={result} inputs={inputs} />
      <Workflow />
      <ExpectedImpact />
      <FutureTesting />
      <ResearchNotes />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <MonitoringSitesSection />
      </div>
    </div>
  );
}