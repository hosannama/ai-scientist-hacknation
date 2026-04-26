import { interpolate } from "remotion";

export const COLORS = {
  bg: "#f8fafc",
  surface: "#ffffff",
  surface2: "#f1f5f9",
  border: "#e2e8f0",
  accent: "#1d4ed8",
  accentLight: "#eff6ff",
  teal: "#0891b2",
  success: "#059669",
  warning: "#d97706",
  danger: "#dc2626",
  ink: "#0f172a",
  body: "#334155",
  muted: "#64748b",
  chart: ["#1d4ed8", "#0891b2", "#7c3aed", "#059669", "#d97706", "#dc2626", "#0f766e"],
};

export const FONT = {
  sans: "Inter, system-ui, sans-serif",
  mono: '"JetBrains Mono", monospace',
};

export const HYPOTHESIS =
  "Does CRISPR-Cas9 efficiently edit plant cell genomes via Agrobacterium-mediated transformation?";

// Convenience animation helpers
export const fi = (frame, start, duration, from = 0, to = 1) =>
  interpolate(frame, [start, start + duration], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const MOCK = {
  novelty: "similar work exists",
  references: [
    {
      id: 1,
      title:
        "CRISPR-Cas9 mediated genome editing via Agrobacterium-mediated plant transformation",
      venue: "Nature Plants",
      year: 2023,
      url: "https://doi.org/10.1038/s41477-023",
    },
    {
      id: 2,
      title:
        "Efficient plant genome editing via Agrobacterium tumefaciens for crop improvement",
      venue: "Plant Cell",
      year: 2022,
      url: "https://doi.org/10.1093/plcell/koac071",
    },
    {
      id: 3,
      title:
        "High-frequency CRISPR/Cas9-mediated targeted mutagenesis in Arabidopsis thaliana",
      venue: "Plant Journal",
      year: 2021,
      url: "https://doi.org/10.1111/tpj.15134",
    },
  ],
  protocol: [
    { num: "01", title: "Design sgRNA oligonucleotides targeting FT and AP1 loci using CHOPCHOP v3", done: true },
    { num: "02", title: "Clone Cas9 and sgRNA cassette into pHSE401 binary vector via NheI/SpeI restriction sites", active: true, citations: 2 },
    { num: "03", title: "Transform Agrobacterium tumefaciens GV3101 via freeze-thaw electroporation", citations: 1 },
    { num: "04", title: "Cultivate Arabidopsis thaliana leaf disc explants on MS basal medium + 2% sucrose" },
    { num: "05", title: "Co-cultivate leaf discs with Agrobacterium (OD600 = 0.5) for 48h at 22°C in dark" },
    { num: "06", title: "Transfer to kanamycin (50 mg/L) + cefotaxime (250 mg/L) selection medium for 3 weeks" },
    { num: "07", title: "Regenerate shoots from resistant green calli on BA/NAA hormone-supplemented MS medium" },
    { num: "08", title: "Validate edits via T7 Endonuclease I assay and Sanger sequencing of target loci" },
  ],
  stats: {
    budget: "$1,450",
    timeline: "Day 1 – Day 49",
    steps: 8,
    materials: 7,
  },
  budget: {
    total: 1450,
    items: [
      { label: "Reagents & Consumables", value: 566, color: "#1d4ed8", pct: 39 },
      { label: "Equipment Use", value: 450, color: "#0891b2", pct: 31 },
      { label: "DNA Sequencing", value: 275, color: "#7c3aed", pct: 19 },
      { label: "Labor Overhead", value: 159, color: "#059669", pct: 11 },
    ],
  },
  materials: [
    { name: "pHSE401 Binary Vector", supplier: "Addgene", sku: "#66906", qty: "1 unit", price: "$165", alts: ["Sigma #P7117 — $189", "Merck #EM4401 — $175"] },
    { name: "Agrobacterium tumefaciens GV3101", supplier: "Sigma-Aldrich", sku: "P0781", qty: "1 vial", price: "$89", alts: ["ATCC #BAA-2156 — $110"] },
    { name: "MS Basal Medium", supplier: "Sigma-Aldrich", sku: "M5519", qty: "25 L", price: "$52", alts: [] },
    { name: "Kanamycin Sulfate", supplier: "Sigma-Aldrich", sku: "K1377", qty: "5 g", price: "$38", alts: [] },
    { name: "T7 Endonuclease I", supplier: "NEB", sku: "M0302S", qty: "500 U", price: "$78", alts: ["ThermoFisher #EN0691 — $95"] },
  ],
  timeline: [
    {
      phase: 1,
      label: "Construct Preparation",
      days: "Days 1–7",
      color: "#1d4ed8",
      tasks: ["Design and synthesize sgRNA oligonucleotides", "Clone cassette into pHSE401 binary vector"],
    },
    {
      phase: 2,
      label: "Plant Transformation & Selection",
      days: "Days 8–35",
      color: "#0891b2",
      tasks: [
        "Co-cultivate leaf discs with Agrobacterium (OD600 = 0.5)",
        "Select resistant calli on kanamycin medium",
        "Regenerate shoots from resistant calli",
      ],
    },
    {
      phase: 3,
      label: "Validation & Analysis",
      days: "Days 36–49",
      color: "#7c3aed",
      tasks: [
        "PCR screen of regenerated T0 plants",
        "T7EI assay for indel detection",
        "Sanger sequencing of FT and AP1 loci",
      ],
    },
  ],
  validation: [
    {
      metric: "Editing Efficiency",
      method: "T7EI assay + Sanger sequencing",
      success: "≥15% of transformed plants show indels",
      failure: "<5% editing rate detected",
    },
    {
      metric: "Callus Regeneration Rate",
      method: "Visual scoring at Day 28",
      success: "≥60% explants produce green calli",
      failure: "<30% regeneration or browning observed",
    },
    {
      metric: "Off-target Mutation Rate",
      method: "WGS at top-5 predicted off-target sites",
      success: "<0.5% off-target mutations per site",
      failure: ">2% off-target rate at any predicted site",
    },
    {
      metric: "Stable T-DNA Integration",
      method: "PCR with T-DNA border primers",
      success: "T-DNA detected in ≥80% of screened plants",
      failure: "T-DNA absent or only transient expression",
    },
  ],
};
