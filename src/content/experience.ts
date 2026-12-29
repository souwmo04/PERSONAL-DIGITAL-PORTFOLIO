import type { Achievement, SkillGroup, TimelineEntry } from "./types";

/** Career, community and education, newest first. */
export const timeline: TimelineEntry[] = [
  {
    period: "Sep 2025 – Present",
    title: "Research Assistant",
    org: "TriModal AI Lab, North South University",
    detail: "Research in machine learning, NLP and multimodal AI under faculty supervision.",
    points: [
      "Design, train and evaluate deep learning models with PyTorch and TensorFlow",
      "Build data preprocessing pipelines, dataset curation strategies and evaluation benchmarks",
      "Help write papers, analyse experiments and prepare work for international venues",
      "Working on DashLens, a vision-language approach to accessible dashboard question answering",
    ],
    kind: "research",
    mode: "On-site · Dhaka",
    tags: ["PyTorch", "Multimodal AI", "VLMs", "NLP", "Benchmarking"],
  },
  {
    period: "Jan 2026 – Present",
    title: "Freelance Software Developer",
    org: "Agency projects",
    detail:
      "I take on short projects through an agency: small software builds and computer-science problems for clients, delivered on tight timelines.",
    points: [
      "Solve CSE tasks end to end, from algorithms and data structures to databases and machine learning",
      "Build small web and desktop applications to a client's brief",
      "Pick up a new stack quickly when a project needs it",
    ],
    kind: "engineering",
    mode: "Remote",
    tags: ["Problem solving", "Python", "Java", "C++", "Web development", "Machine learning"],
  },
  {
    period: "Apr 2023 – Jan 2025",
    title: "Graphics Designer, Sub Executive",
    org: "IEEE NSU Student Branch",
    detail: "Designed visual and promotional material for the branch's technical events, workshops and conferences.",
    points: [
      "Worked with organising teams to deliver designs under strict deadlines",
      "Named Best Sub Executive Body Member (2023–2025)",
    ],
    kind: "design",
    tags: ["Visual design", "Event branding", "Promotional design", "Teamwork"],
  },
  {
    period: "2022 – 2023",
    title: "Volunteer",
    org: "IEEE NSU Student Branch",
    detail: "Volunteered across branch events and was named Best Volunteer of the Year (2022–2023).",
    kind: "leadership",
  },
  {
    period: "Graduated Dec 2026",
    title: "BSc in Computer Science & Engineering",
    org: "North South University, Bangladesh",
    detail:
      "Coursework includes Artificial Intelligence (CSE440), Machine Learning (CSE445), Pattern Recognition & Neural Networks (CSE465), Computer Vision (CSE468), Linear Algebra, Probability & Statistics, and the Design & Analysis of Algorithms.",
    kind: "education",
  },
  {
    period: "2021",
    title: "Higher Secondary Certificate (HSC)",
    org: "Milestone College",
    detail: "Higher secondary education.",
    kind: "education",
  },
  {
    period: "2016 – 2019",
    title: "SSC (2019) · JSC (2016)",
    org: "Adamjee Cantonment Public School",
    detail: "Junior and secondary school certificates.",
    kind: "education",
  },
];

/**
 * Achievements. Keep wording factual: rank, scope, team.
 * The first four are shown as large cards; the rest appear in a compact list.
 * Leave `year` empty if you don't want a year shown.
 */
export const achievements: Achievement[] = [
  {
    year: "2026",
    rank: "Champion",
    rankNote: "Regional",
    event: "NASA Space Apps Challenge",
    scope: "Rangpur Region",
    team: "Team Oblivion",
  },
  {
    year: "",
    rank: "Champion",
    rankNote: "1st place",
    event: "Generative AI Hackathon with IBM Granite",
    scope: "Organised by IBM",
  },
  {
    year: "2025",
    rank: "10th",
    rankNote: "Shared task ranking",
    event: "BLP-2025 Task 2: Bangla Code Generation",
    scope: "Published in the ACL Anthology · USD 200 workshop subsidy",
    team: "Team NSU_PiedPiper",
    href: "/research/nsu-piedpiper-blp-2025",
  },
  {
    year: "2025",
    rank: "1st Runner-up",
    rankNote: "Regional · Global Nominee",
    event: "NASA Space Apps Challenge",
    scope: "Barishal Region",
    team: "Team Sirius",
  },
  {
    year: "2026",
    rank: "5th",
    rankNote: "Place",
    event: "CyberFrames",
    scope: "Awarded BDT 30,000",
    team: "Team Five_step_verification",
  },
  {
    year: "",
    rank: "Top 15",
    rankNote: "of 148 teams",
    event: "Innovation Challenge 262 (Season 20)",
    scope: "Capstone project · NSU ACM Student Chapter",
  },
  {
    year: "2025",
    rank: "Best Ambassador",
    rankNote: "Award",
    event: "1st International Congress on Artificial Intelligence (ICAI 2025)",
    scope: "Ambassador recognition",
  },
  {
    year: "2025",
    rank: "Top 10",
    rankNote: "Finalist",
    event: "UIU CSE Fest 2025",
    scope: "Finalist",
  },
  {
    year: "2024",
    rank: "Top 5",
    rankNote: "Finalist",
    event: "BUET CSE Fest Game Jam",
    scope: "Finalist",
  },
  {
    year: "2023 – 2025",
    rank: "Best Sub Executive",
    rankNote: "Body Member",
    event: "IEEE NSU Student Branch",
    scope: "Graphics team",
  },
  {
    year: "2022 – 2023",
    rank: "Best Volunteer",
    rankNote: "of the Year",
    event: "IEEE NSU Student Branch",
    scope: "Volunteer recognition",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    note: "Languages I think in",
    items: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "Dart"],
  },
  {
    id: "ml",
    label: "AI & Machine Learning",
    note: "Building and training models",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "Scikit-learn", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    id: "research",
    label: "AI Research",
    note: "Areas I work in",
    items: ["LLMs", "RAG", "NLP", "Computer Vision", "VLMs", "Fine-tuning", "Transformers", "CNN", "LSTM"],
  },
  {
    id: "development",
    label: "Development",
    note: "Turning models into products",
    items: ["HTML", "CSS", "React", "Next.js", "FastAPI", "Django", "Node.js", "Flutter", "React Native", "MongoDB", "MySQL", "SQLite"],
  },
  {
    id: "tools",
    label: "Tools",
    note: "Everyday environment",
    items: ["Git", "GitHub", "GitHub Actions", "Docker", "Linux", "Jupyter", "Google Colab", "Selenium"],
  },
];
