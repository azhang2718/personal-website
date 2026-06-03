export type Experience = {
  id: string
  track: "work" | "leadership"
  role: string
  org: string
  startDate: string       // ISO "YYYY-MM-DD", first of month
  endDate: string | null  // ISO or null = ongoing
  displayDate: string     // exactly as shown in UI
  bullets: string[]
  logo?: string           // /public path to logo image
}

export const experiences: Experience[] = [
  // ── Work & Research ──────────────────────────────────────────────────────────
  {
    id: "W01",
    track: "work",
    role: "Undergraduate Researcher",
    org: "Secure and Intelligent Microsystems Lab",
    startDate: "2024-09-01",
    endDate: null,
    displayDate: "Sep 2024 – Present",
    logo: "/logos/sims.png",
    bullets: [
      "Designing analog ICs in 180nm CMOS — amplifier topologies optimized for bandwidth and power trade-offs",
      "Running AC and operating-point simulations; collaborating with graduate students on tape-out prep",
    ],
  },
  {
    id: "W02",
    track: "work",
    role: "Research Intern",
    org: "MD Anderson Cancer Center",
    startDate: "2024-06-01",
    endDate: "2024-08-01",
    displayDate: "Jun – Aug 2024",
    logo: "/logos/mdanderson.png",
    bullets: [
      "Analyzed effects of pathway inhibition on tumor progression using R, informing small molecule drug development strategy",
      "Streamlined experimental workflows to test drug effects on preventing non-small cell lung cancer, reducing variability and improving reproducibility",
    ],
  },
  {
    id: "W03",
    track: "work",
    role: "Research Intern",
    org: "Texas Heart Institute",
    startDate: "2023-06-01",
    endDate: "2023-08-01",
    displayDate: "Jun – Aug 2023",
    logo: "/logos/thi.jpg",
    bullets: [
      "Worked alongside electrical engineers and researchers on cardiac device prototyping — pacemakers, catheters, and total artificial hearts",
      "Analyzed ECG data and observed surgical procedures testing next-generation cardiac devices",
      "Gained deep exposure to the intersection of electrical engineering and cardiovascular medicine",
    ],
  },
  {
    id: "W04",
    track: "work",
    role: "Research Intern",
    org: "Baylor College of Medicine",
    startDate: "2022-08-01",
    endDate: "2023-05-01",
    displayDate: "Aug 2022 – May 2023",
    logo: "/logos/baylor.png",
    bullets: [
      "Conducted bioinformatics research project with professor to automate the masking of Single Nucleotide Polymorphisms (SNPs) to protect patient privacy",
      "Utilized R Programming to create software that allows users to replace SNPs with alternative nucleotides in DNA sequences in order to separate genomic data from patient identity",
    ],
  },
  {
    id: "W05",
    track: "work",
    role: "Research Intern",
    org: "Florida International University",
    startDate: "2022-06-01",
    endDate: "2022-08-01",
    displayDate: "Jun – Jul 2022",
    logo: "/logos/fiu.jpg",
    bullets: [
      "Conducted and presented a scientific research project on protein analysis to mitigate the effects of acute lung injury / ARDS",
      "Assisted in research on developing hypoimmunogenic human induced pluripotent stem cells for treatment of CNS injury",
    ],
  },

  // ── Leadership ───────────────────────────────────────────────────────────────
  {
    id: "L01",
    track: "leadership",
    role: "Outreach Director",
    org: "Adaptive Skate Houston",
    startDate: "2026-05-01",
    endDate: null,
    displayDate: "May 2026 – Present",
    logo: "/logos/adaptive-skate.png",
    bullets: [
      "Leading outreach efforts to expand programming and community partnerships for adaptive skating",
      "Coordinating events and communications to connect participants, families, and volunteers",
    ],
  },
  {
    id: "L02",
    track: "leadership",
    role: "President",
    org: "Chinese Student Association",
    startDate: "2026-05-01",
    endDate: null,
    displayDate: "May 2026 – Present",
    logo: "/logos/csa.jpg",
    bullets: [
      "Leading Rice's largest cultural organization — setting vision, managing executive board, and driving community programming",
      "Building on prior year as Treasurer to continue growing membership and event quality",
    ],
  },
  {
    id: "L03",
    track: "leadership",
    role: "Treasurer",
    org: "Chinese Student Association",
    startDate: "2025-08-01",
    endDate: "2026-05-01",
    displayDate: "Aug 2025 – May 2026",
    logo: "/logos/csa.jpg",
    bullets: [
      "Managed budget and financials for one of Rice's largest cultural organizations",
      "Coordinated fundraisers, tracked expenses, and communicated financial updates to the executive board",
      "Identified sponsorship opportunities with former clients and local businesses to fund member events",
    ],
  },
  {
    id: "L04",
    track: "leadership",
    role: "Hardware Lead",
    org: "Neurotech@Rice",
    startDate: "2024-09-01",
    endDate: "2025-05-01",
    displayDate: "Sep 2024 – May 2025",
    logo: "/logos/neurotech.jpg",
    bullets: [
      "Led a team of 10 students building a neural-interfacing hardware project from scratch",
      "Organized monthly technical workshops attended by 30+ members; rebuilt team attendance after early retention issues",
      "Managed sprint schedules and kept the project on track through the full academic year",
    ],
  },
]
