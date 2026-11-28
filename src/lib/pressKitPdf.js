/**
 * Builds the project summary PDF in the browser, from the team's own published
 * project content — so the download always matches what the website says.
 * jsPDF is imported on demand so it never loads for visitors who don't use it.
 */

const FIELD_ORDER = [
  ["Problem", "problem"],
  ["Research question", "research_question"],
  ["Background", "background"],
  ["Concept", "concept"],
  ["Development process", "development_process"],
  ["Materials", "materials"],
  ["Methodology", "methodology"],
  ["Observations", "observations"],
  ["Results", "results"],
  ["Limitations", "limitations"],
  ["Next steps", "next_steps"],
];

const INK = [23, 63, 50];
const BODY = [58, 68, 63];
const MUTED = [116, 128, 122];
const TEAL = [67, 139, 120];

export async function downloadProjectSummaryPdf(project, contactEmail) {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 56;
  const contentWidth = pageWidth - margin * 2;
  const bottom = pageHeight - margin - 28;
  let y = margin;

  const write = (text, { size = 10.5, style = "normal", color = BODY, leading = 15.5 } = {}) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    doc.splitTextToSize(String(text), contentWidth).forEach((line) => {
      if (y + leading > bottom) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += leading;
    });
  };

  const heading = (text) => {
    y += 10;
    if (y + 26 > bottom) {
      doc.addPage();
      y = margin;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(INK[0], INK[1], INK[2]);
    doc.text(String(text).toUpperCase(), margin, y);
    y += 6;
  };

  write("SYMBIOTIX · PROJECT SUMMARY", { size: 8.5, style: "bold", color: TEAL });
  y += 4;
  write(project?.title || "Project", { size: 22, style: "bold", color: INK, leading: 26 });

  const meta = [project?.category, project?.stage ? `Stage: ${project.stage}` : null].filter(Boolean).join("  ·  ");
  if (meta) {
    y += 2;
    write(meta, { size: 9, color: MUTED, leading: 13 });
  }

  if (project?.summary) {
    y += 6;
    write(project.summary, { size: 11, style: "italic", color: [45, 55, 50] });
  }

  FIELD_ORDER.forEach(([label, key]) => {
    if (project?.[key]) {
      heading(label);
      write(project[key]);
    }
  });

  y += 18;
  if (y + 70 > bottom) {
    doc.addPage();
    y = margin;
  }
  heading("About this document");
  write("Student work in progress. Concept work is labelled as such, and nothing in this document is a validated scientific result or an endorsement by any organization.", {
    size: 9,
    color: MUTED,
    leading: 13,
  });
  if (contactEmail) write(`Contact: ${contactEmail}`, { size: 9, color: MUTED, leading: 13 });
  write(
    `Generated from the SYMBIOTIX website on ${new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}.`,
    { size: 9, color: MUTED, leading: 13 }
  );

  const slug = (project?.title || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  doc.save(`symbiotix-${slug}-summary.pdf`);
}