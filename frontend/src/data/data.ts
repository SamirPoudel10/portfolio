// ============================================================================
// Mock data matching types.ts — for local frontend dev without a live Strapi
// ============================================================================
// Replace your existing import statement with these individual imports:
import type { Award } from "../types/award";
import type { Blog,BlogCategory } from "../types/blog";
import type { Course } from "../types/course";
import type { Education } from "../types/education";
import type { EngineeringWorks} from "../types/engineeringWorks";
import type { Experience } from "../types/experience";
import type { Profile } from "../types/profile";
import type { Publication } from "../types/publication";
import type { ResearchProject } from "../types/researchProject";
import type { Supervision } from "../types/supervision";
import type { StrapiMedia, BlocksContent } from "../types/strapiResponse"; // Assuming these are here
let idCounter = 1;
const nextId = () => idCounter++;

const now = new Date();
const daysAgo = (n: number) =>
  new Date(now.getTime() - n * 86400000).toISOString();

const mockMedia = (
  name: string,
  ext: string = ".jpg",
  mime: string = "image/jpeg"
): StrapiMedia => ({
  id: nextId(),
  documentId: `doc_${name.replace(/\W+/g, "_")}`,
  name: `${name}${ext}`,
  alternativeText: name,
  caption: null,
  width: 1200,
  height: 800,
  formats: {
    thumbnail: {
      name: `thumbnail_${name}${ext}`,
      hash: `thumb_${name}`,
      ext,
      mime,
      width: 156,
      height: 104,
      size: 8.4,
      url: `https://picsum.photos/seed/${name}/156/104`,
    },
    small: {
      name: `small_${name}${ext}`,
      hash: `small_${name}`,
      ext,
      mime,
      width: 500,
      height: 333,
      size: 32.1,
      url: `https://picsum.photos/seed/${name}/500/333`,
    },
  },
  hash: `${name}_hash`,
  ext,
  mime,
  size: 145.2,
  url: `https://picsum.photos/seed/${name}/1200/800`,
  previewUrl: null,
  provider: "cloudinary",
  createdAt: daysAgo(60),
  updatedAt: daysAgo(10),
  publishedAt: daysAgo(60),
});

const mockBlocks = (paragraphs: string[]): BlocksContent =>
  paragraphs.map((text) => ({
    type: "paragraph",
    children: [{ type: "text", text }],
  }));

// ----------------------------------------------------------------------------
// Blog Categories
// ----------------------------------------------------------------------------

export const mockBlogCategories: BlogCategory[] = [
  {
    id: nextId(),
    documentId: "cat_power-systems",
    name: "Power Systems",
    slug: "power-systems",
    description: mockBlocks(["Articles on grid analysis, distribution, and power electronics."]),
    color: "#7c3aed",
    icon: "zap",
    blogs: [],
    createdAt: daysAgo(200),
    updatedAt: daysAgo(200),
    publishedAt: daysAgo(200),
  },
  {
    id: nextId(),
    documentId: "cat_embedded-systems",
    name: "Embedded Systems",
    slug: "embedded-systems",
    description: mockBlocks(["PLCs, microcontrollers, and automation write-ups."]),
    color: "#0ea5e9",
    icon: "cpu",
    blogs: [],
    createdAt: daysAgo(190),
    updatedAt: daysAgo(190),
    publishedAt: daysAgo(190),
  },
  {
    id: nextId(),
    documentId: "cat_web-dev",
    name: "Web Development",
    slug: "web-development",
    description: mockBlocks(["Frontend, backend, and full-stack notes."]),
    color: "#f59e0b",
    icon: "code",
    blogs: [],
    createdAt: daysAgo(180),
    updatedAt: daysAgo(180),
    publishedAt: daysAgo(180),
  },
];

// ----------------------------------------------------------------------------
// Blogs
// ----------------------------------------------------------------------------

export const mockBlogs: Blog[] = [
  {
    id: nextId(),
    documentId: "blog_radial-feeder-analysis",
    title: "Radial Distribution Feeder Analysis in MATLAB",
    slug: "radial-distribution-feeder-analysis-matlab",
    excerpt: "A walkthrough of load-flow analysis on a radial feeder using MATLAB.",
    content: mockBlocks([
      "Radial distribution feeders are the backbone of most low-voltage networks.",
      "In this post I walk through building a load-flow solver in MATLAB from scratch.",
    ]),
    coverImage: mockMedia("radial-feeder-cover"),
    blog_categories: [mockBlogCategories[0]],
    tags: [
      { id: nextId(), label: "MATLAB" },
      { id: nextId(), label: "Power Flow" },
    ],
    publishedDate: daysAgo(45),
    readingTIme: 8,
    featured: true,
    pinnedOrder: 1,
    relatedPosts: [],
    blogs: [],
    viewCount: 342,
    attachments: [mockMedia("feeder-diagram", ".png", "image/png")],
    codeSnippetLang: "matlab",
    seo: [
      {
        id: nextId(),
        metaTitle: "Radial Feeder Analysis in MATLAB",
        metaDescription: "Load-flow analysis walkthrough for radial distribution feeders using MATLAB.",
        ogImage: mockMedia("feeder-og"),
        canonicalUrl: "https://example.com/blog/radial-distribution-feeder-analysis-matlab",
        noindex: false,
      },
    ],
    isArchieve: false,
    createdAt: daysAgo(45),
    updatedAt: daysAgo(20),
    publishedAt: daysAgo(45),
  },
  {
    id: nextId(),
    documentId: "blog_plc-traffic-light",
    title: "Building a PLC Traffic Light Control System",
    slug: "plc-traffic-light-control-system",
    excerpt: "Ladder logic design for a 4-way intersection traffic light system.",
    content: mockBlocks([
      "This lab report covers timer-based ladder logic for a traffic light controller.",
      "We cover state transitions, timers, and edge cases like pedestrian crossing requests.",
    ]),
    coverImage: mockMedia("plc-traffic-cover"),
    blog_categories: [mockBlogCategories[1]],
    tags: [
      { id: nextId(), label: "PLC" },
      { id: nextId(), label: "Ladder Logic" },
    ],
    publishedDate: daysAgo(30),
    readingTIme: 6,
    featured: false,
    pinnedOrder: 2,
    relatedPosts: [],
    blogs: [],
    viewCount: 198,
    attachments: [],
    codeSnippetLang: "C",
    seo: [
      {
        id: nextId(),
        metaTitle: "PLC Traffic Light Control",
        metaDescription: "Ladder logic design walkthrough for a 4-way traffic light system.",
        ogImage: mockMedia("plc-og"),
        canonicalUrl: "https://example.com/blog/plc-traffic-light-control-system",
        noindex: false,
      },
    ],
    isArchieve: false,
    createdAt: daysAgo(30),
    updatedAt: daysAgo(15),
    publishedAt: daysAgo(30),
  },
  {
    id: nextId(),
    documentId: "blog_tanstack-router-forms",
    title: "Multi-step Forms with TanStack Router and React Hook Form",
    slug: "multi-step-forms-tanstack-router-react-hook-form",
    excerpt: "Patterns for building a large registration form without prop-drilling.",
    content: mockBlocks([
      "Splitting a 900-line form component into hooks, providers, and reusable UI.",
      "FormProvider and useFormContext keep state accessible without prop-drilling.",
    ]),
    coverImage: mockMedia("forms-cover"),
    blog_categories: [mockBlogCategories[2]],
    tags: [
      { id: nextId(), label: "React" },
      { id: nextId(), label: "TypeScript" },
      { id: nextId(), label: "Forms" },
    ],
    publishedDate: daysAgo(10),
    readingTIme: 12,
    featured: true,
    pinnedOrder: 0,
    relatedPosts: [],
    blogs: [],
    viewCount: 87,
    attachments: [],
    codeSnippetLang: "Python",
    seo: [
      {
        id: nextId(),
        metaTitle: "Multi-step Forms with TanStack Router",
        metaDescription: "How to structure large multi-step forms using React Hook Form and context.",
        ogImage: mockMedia("forms-og"),
        canonicalUrl: "https://example.com/blog/multi-step-forms-tanstack-router-react-hook-form",
        noindex: false,
      },
    ],
    isArchieve: false,
    createdAt: daysAgo(10),
    updatedAt: daysAgo(2),
    publishedAt: daysAgo(10),
  },
];

// ----------------------------------------------------------------------------
// Awards
// ----------------------------------------------------------------------------

export const mockAwards: Award[] = [
  {
    id: nextId(),
    documentId: "award_best-paper-2024",
    title: "Best Paper Award",
    issuingOrganizatoin: "IEEE Nepal Subsection",
    year: 2024,
    description: mockBlocks(["Awarded for outstanding contribution to power systems research."]),
    certificateFile: [mockMedia("best-paper-cert", ".pdf", "application/pdf")],
    category: "research",
    createdAt: daysAgo(300),
    updatedAt: daysAgo(300),
    publishedAt: daysAgo(300),
  },
  {
    id: nextId(),
    documentId: "award_teaching-excellence",
    title: "Teaching Excellence Award",
    issuingOrganizatoin: "Pulchowk Campus, IOE",
    year: 2023,
    description: mockBlocks(["Recognized for excellence in undergraduate instruction."]),
    certificateFile: [mockMedia("teaching-award-cert", ".pdf", "application/pdf")],
    category: "teaching",
    createdAt: daysAgo(400),
    updatedAt: daysAgo(400),
    publishedAt: daysAgo(400),
  },
];

// ----------------------------------------------------------------------------
// Courses
// ----------------------------------------------------------------------------

export const mockCourses: Course[] = [
  {
    id: nextId(),
    documentId: "course_power-systems-analysis",
    courseCode: true,
    courseName: "Power Systems Analysis",
    level: "Undergraduate",
    semester: "Fall",
    year: 2025,
    institution: "Pulchowk Campus, IOE",
    syllabus: mockMedia("psa-syllabus", ".pdf", "application/pdf"),
    description: mockBlocks(["Covers load flow, fault analysis, and stability studies."]),
    topics: [
      { id: nextId(), label: "Load Flow" },
      { id: nextId(), label: "Fault Analysis" },
    ],
    isCurrent: true,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(5),
    publishedAt: daysAgo(120),
  },
  {
    id: nextId(),
    documentId: "course_control-systems",
    courseCode: true,
    courseName: "Control Systems",
    level: "Undergraduate",
    semester: "Spring",
    year: 2025,
    institution: "Pulchowk Campus, IOE",
    syllabus: mockMedia("control-syllabus", ".pdf", "application/pdf"),
    description: mockBlocks(["PID control, state-space methods, and PLC programming."]),
    topics: [
      { id: nextId(), label: "PID Control" },
      { id: nextId(), label: "PLC" },
    ],
    isCurrent: false,
    createdAt: daysAgo(280),
    updatedAt: daysAgo(200),
    publishedAt: daysAgo(280),
  },
];

// ----------------------------------------------------------------------------
// Education
// ----------------------------------------------------------------------------

export const mockEducation: Education[] = [
  {
    id: nextId(),
    documentId: "edu_bachelor-electrical",
    degree: "Bachelor",
    degreeLabel: "B.E. in Electrical Engineering",
    field: "Electrical Engineering",
    institution: "Pulchowk Campus, Institute of Engineering",
    location: [
      {
        id: nextId(),
        name: "Pulchowk Campus",
        addressLine1: "Pulchowk",
        addressLine2: "",
        city: "Lalitpur",
        state: "Bagmati",
        country: "Nepal",
        mapUrl: "https://maps.google.com/?q=Pulchowk+Campus",
      },
    ],
    startYear: "2022-08-01",
    endYear: "2026-07-01",
    thesisTitle: "",
    advisor: "",
    description: mockBlocks(["Undergraduate coursework in power systems, control, and electronics."]),
    institutionLogo: mockMedia("pulchowk-logo", ".png", "image/png"),
    order: 1,
    createdAt: daysAgo(500),
    updatedAt: daysAgo(50),
    publishedAt: daysAgo(500),
  },
];

// ----------------------------------------------------------------------------
// Engineering Works (no attributes in schema)
// ----------------------------------------------------------------------------

// ----------------------------------------------------------------------------
// Engineering Works
// ----------------------------------------------------------------------------

export const mockEngineeringWorks: EngineeringWorks[] = [
  {
    id: nextId(),
    documentId: "ework_plc-traffic-light-rig",
    title: "PLC-Based Traffic Light Controller",
    slug: "plc-traffic-light-controller",
    category: "hardware",
    summary: "A physical 4-way intersection rig driven by ladder logic, built for the Control Systems lab.",
    description: mockBlocks([
      "Built a working tabletop intersection with LEDs and pushbuttons wired to a PLC.",
      "Handles pedestrian crossing requests and timed state transitions in ladder logic.",
    ]),
    techStack: [
      { id: nextId(), label: "PLC" },
      { id: nextId(), label: "Ladder Logic" },
      { id: nextId(), label: "24V Relay Wiring" },
    ],
    role: "Solo",
    images: [mockMedia("traffic-rig-1", ".png", "image/png"), mockMedia("traffic-rig-2", ".png", "image/png")],
    coverImage: mockMedia("traffic-rig-cover", ".png", "image/png"),
    repoUrl: "",
    demoUrl: "https://example.com/demos/plc-traffic-light",
    schematic: mockMedia("traffic-rig-schematic", ".pdf", "application/pdf"),
    completedDate: daysAgo(28),
    isOngoing: false,
    featured: true,
    createdAt: daysAgo(30),
    updatedAt: daysAgo(28),
    publishedAt: daysAgo(28),
  },
  {
    id: nextId(),
    documentId: "ework_solar-charge-controller",
    title: "PWM Solar Charge Controller",
    slug: "pwm-solar-charge-controller",
    category: "mixed",
    summary: "A custom PCB and firmware for regulating charge from a small solar panel to a 12V battery bank.",
    description: mockBlocks([
      "Designed the PCB in KiCad and wrote the PWM control firmware in C.",
      "Includes overcharge protection and a basic load-shedding cutoff.",
    ]),
    techStack: [
      { id: nextId(), label: "KiCad" },
      { id: nextId(), label: "Embedded C" },
      { id: nextId(), label: "PWM" },
    ],
    role: "Team lead",
    images: [mockMedia("solar-pcb-1", ".png", "image/png")],
    coverImage: mockMedia("solar-pcb-cover", ".png", "image/png"),
    repoUrl: "https://github.com/samir/solar-charge-controller",
    demoUrl: "",
    schematic: mockMedia("solar-pcb-schematic", ".pdf", "application/pdf"),
    completedDate: daysAgo(90),
    isOngoing: false,
    featured: false,
    createdAt: daysAgo(95),
    updatedAt: daysAgo(90),
    publishedAt: daysAgo(90),
  },
  {
    id: nextId(),
    documentId: "ework_line-following-robot",
    title: "Line-Following Robot",
    slug: "line-following-robot",
    category: "firmware",
    summary: "A PID-tuned line-following robot built for an intra-college robotics competition.",
    description: mockBlocks([
      "Used an Arduino Nano with an IR sensor array and a PID loop for smooth cornering.",
      "Placed in the top 3 at the Pulchowk robotics competition.",
    ]),
    techStack: [
      { id: nextId(), label: "Arduino" },
      { id: nextId(), label: "PID Control" },
      { id: nextId(), label: "IR Sensors" },
    ],
    role: "Team lead",
    images: [mockMedia("line-robot-1", ".png", "image/png"), mockMedia("line-robot-2", ".png", "image/png")],
    coverImage: mockMedia("line-robot-cover", ".png", "image/png"),
    repoUrl: "https://github.com/samir/line-following-robot",
    demoUrl: "https://example.com/demos/line-following-robot",
    schematic: undefined,
    completedDate: daysAgo(200),
    isOngoing: false,
    featured: false,
    createdAt: daysAgo(210),
    updatedAt: daysAgo(200),
    publishedAt: daysAgo(200),
  },
  {
    id: nextId(),
    documentId: "ework_home-energy-monitor",
    title: "Home Energy Monitor",
    slug: "home-energy-monitor",
    category: "software",
    summary: "An ESP32-based energy monitor with a web dashboard for tracking household power usage.",
    description: mockBlocks([
      "Reads current/voltage via a CT clamp and ships readings over MQTT to a small dashboard.",
      "Currently adding historical charts and per-appliance load estimation.",
    ]),
    techStack: [
      { id: nextId(), label: "ESP32" },
      { id: nextId(), label: "MQTT" },
      { id: nextId(), label: "React" },
    ],
    role: "Solo",
    images: [mockMedia("energy-monitor-1", ".png", "image/png")],
    coverImage: mockMedia("energy-monitor-cover", ".png", "image/png"),
    repoUrl: "https://github.com/samir/home-energy-monitor",
    demoUrl: "",
    schematic: mockMedia("energy-monitor-schematic", ".pdf", "application/pdf"),
    completedDate: daysAgo(5),
    isOngoing: true,
    featured: true,
    createdAt: daysAgo(60),
    updatedAt: daysAgo(5),
    publishedAt: daysAgo(60),
  },
];
// ----------------------------------------------------------------------------
// Experience
// ----------------------------------------------------------------------------

export const mockExperiences: Experience[] = [
  {
    id: nextId(),
    documentId: "exp_electrical-club-lead-dev",
    title: "Lead Developer, Electrical Club Website",
    organization: "Electrical Club, Pulchowk Campus",
    location: {
      id: 1,
      name: "Pulchowk Campus",
      addressLine1: "Pulchowk",
      addressLine2: "",
      city: "Lalitpur",
      state: "Bagmati",
      country: "Nepal",
      mapUrl: "https://maps.google.com/?q=Pulchowk+Campus",
    },
    startDate: "2025-01-15",
    endDate: undefined,
    isCurrent: true,
    type: "academic",
    description: mockBlocks(["Built and maintain the club's full-stack site: React/Vite frontend, Strapi backend."]),
    logo: mockMedia("club-logo", ".png", "image/png"),
    order: 1,
    createdAt: daysAgo(180),
    updatedAt: daysAgo(3),
    publishedAt: daysAgo(180),
  },
  {
    id: nextId(),
    documentId: "exp_summer-intern",
    title: "Software Engineering Intern",
    organization: "Local Industry Partner",
    location: {
      id: nextId(),
      name: "Kathmandu Office",
      addressLine1: "New Baneshwor",
      addressLine2: "",
      city: "Kathmandu",
      state: "Bagmati",
      country: "Nepal",
      mapUrl: "https://maps.google.com/?q=New+Baneshwor",
    },
    startDate: "2024-06-01",
    endDate: "2024-08-31",
    isCurrent: false,
    type: "industry",
    description: mockBlocks(["Worked on internal tooling and dashboard development."]),
    logo: mockMedia("intern-logo", ".png", "image/png"),
    order: 2,
    createdAt: daysAgo(360),
    updatedAt: daysAgo(360),
    publishedAt: daysAgo(360),
  },
];

// ----------------------------------------------------------------------------
// Profile (singleType)
// ----------------------------------------------------------------------------

export const mockProfile: Profile = {
  id: nextId(),
  documentId: "profile_singleton",
  fullName: "Samir Shrestha",
  title: "Electrical Engineering Student & Developer",
  tagLine: "Building tools at the intersection of power systems and software.",
  bio: mockBlocks([
    "I'm an electrical engineering student at Pulchowk Campus with a passion for full-stack development.",
    "Currently building the Electrical Club website and exploring power systems research.",
  ]),
  shortBio: "Electrical engineering student and full-stack developer at Pulchowk Campus, IOE.",
  profileImage: mockMedia("profile-photo"),
  heroImage: mockMedia("hero-photo"),
  cvFile: mockMedia("samir-cv", ".pdf", "application/pdf"),
  email: "samir@example.com",
  phone: 9779800000000,
  officeLocation: "Electrical Engineering Department, Pulchowk Campus",
  socialLinks: [
    { id: nextId(), platform: "github", url: "https://github.com/samir" },
    { id: nextId(), platform: "linkedin", url: "https://linkedin.com/in/samir" },
    { id: nextId(), platform: "google-scholar", url: "https://scholar.google.com/citations?user=samir" },
  ],
  researchInterests: [
    { id: nextId(), label: "Power Systems" },
    { id: nextId(), label: "Embedded Systems" },
    { id: nextId(), label: "Web Development" },
  ],
  seo: [
    {
      id: nextId(),
      metaTitle: "Samir Shrestha — Electrical Club",
      metaDescription: "Portfolio and blog of Samir Shrestha, electrical engineering student and developer.",
      ogImage: mockMedia("profile-og"),
      canonicalUrl: "https://example.com",
      noindex: false,
    },
  ],
  createdAt: daysAgo(500),
  updatedAt: daysAgo(1),
  publishedAt: daysAgo(500),
};

// ----------------------------------------------------------------------------
// Publications
// ----------------------------------------------------------------------------

export const mockPublications: Publication[] = [
  {
    id: nextId(),
    documentId: "pub_hydropower-bcr",
    title: "Benefit-Cost Ratio Analysis of Nepalese Hydropower Projects",
    slug: "benefit-cost-ratio-nepalese-hydropower",
    authors: [
      { id: nextId(), name: "Samir Shrestha", affiliation: "Pulchowk Campus", profileUrl: "", isSelf: true },
      { id: nextId(), name: "Advisor Name", affiliation: "Pulchowk Campus", profileUrl: "", isSelf: false },
    ],
    type: "conference",
    journalOrCOnference: "Nepal Engineering Congress",
    year: 2025,
    volume: "12",
    issu: "3",
    pages: "45-58",
    doi: "10.1000/example.doi",
    url: "https://example.com/publications/hydropower-bcr",
    pdfFile: mockMedia("hydropower-bcr", ".pdf", "application/pdf"),
    abstract: mockBlocks(["A comparative BCR analysis using PW, FW, and AW methods on Upper Tamakoshi and ADB EGMP projects."]),
    citationCount: 4,
    featured: true,
    keywords: [
      { id: nextId(), label: "Hydropower" },
      { id: nextId(), label: "Benefit-Cost Ratio" },
    ],
    research_projects: [],
    supervisions: [],
    createdAt: daysAgo(90),
    updatedAt: daysAgo(60),
    publishedAt: daysAgo(90),
  },
];

// ----------------------------------------------------------------------------
// Research Projects
// ----------------------------------------------------------------------------

export const mockResearchProjects: ResearchProject[] = [
  {
    id: nextId(),
    documentId: "rp_smart-grid-monitoring",
    title: "Smart Grid Monitoring for Rural Nepal",
    slug: "smart-grid-monitoring-rural-nepal",
    summary: "IoT-based monitoring system for rural distribution feeders.",
    description: mockBlocks(["Developing a low-cost sensor network to monitor voltage and load on rural feeders."]),
    fundingAgency: "University Grants Commission, Nepal",
    role: "researcher",
    startDate: "2025-02-01",
    endDate: undefined,
    statusProject: "ongoing",
    collaborators: [
      { id: nextId(), name: "Dr. Advisor Name", affiliation: "Pulchowk Campus", role: "Principal Investigator" },
    ],
    publications: [],
    images: [mockMedia("smart-grid-1"), mockMedia("smart-grid-2")],
    externalLink: "https://example.com/research/smart-grid-monitoring",
    featured: true,
    createdAt: daysAgo(150),
    updatedAt: daysAgo(10),
    publishedAt: daysAgo(150),
  },
];

// ----------------------------------------------------------------------------
// Supervisions
// ----------------------------------------------------------------------------

export const mockSupervisions: Supervision[] = [
  {
    id: nextId(),
    documentId: "sup_student-1",
    studentName: "Anjali Rai",
    degreeLevel: "Bachelor",
    thesisTitle: "Load Forecasting Using Machine Learning",
    startYear: 2024,
    endYear: 2026,
    status_student: "ongoing",
    role: "Supervisor",
    currentPosition: "Undergraduate Student",
    publications: [],
    createdAt: daysAgo(200),
    updatedAt: daysAgo(20),
    publishedAt: daysAgo(200),
  },
];

// ----------------------------------------------------------------------------
// Aggregate export
// ----------------------------------------------------------------------------

export const mockDatabase = {
  profile: mockProfile,
  awards: mockAwards,
  blogs: mockBlogs,
  blogCategories: mockBlogCategories,
  courses: mockCourses,
  education: mockEducation,
  engineeringWorks: mockEngineeringWorks,
  experiences: mockExperiences,
  publications: mockPublications,
  researchProjects: mockResearchProjects,
  supervisions: mockSupervisions,
};

export default mockDatabase;