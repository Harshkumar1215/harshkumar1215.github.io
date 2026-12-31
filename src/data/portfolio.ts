export type SectionId =
  | "welcome"
  | "about"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "contact";

export interface PortfolioSection {
  id: SectionId;
  title: string;
  room: string;
  description: string;
  details: string[];
}

export interface Project {
  id: "reget" | "vision-class" | "agc-3d-game";
  title: string;
  shortTitle: string;
  room: string;
  description: string;
  stack: string;
  features: string[];
  link?: string;
  status?: string;
  mediaNote: string;
}

export const links = {
  github: "https://github.com/Harshkumar1215",
  linkedin: "https://www.linkedin.com/in/harshkumar1215/",
  email: "mailto:harsharshkumar1215@gmail.com",
  reget: "https://play.google.com/store/apps/details?id=com.harsh.reget",
  university: "https://umsagc.in/",
} as const;

export const profile = {
  name: "Harsh Kumar",
  role: "Developer",
  location: "Bhagalpur, Bihar",
  email: "harsharshkumar1215@gmail.com",
  linkedinHandle: "harshkumar1215",
  githubHandle: "Harshkumar1215",
  introduction:
    "Developer with experience across AI-generated creative work, manual software testing, mobile application development, and AI-assisted 3D exploration.",
  interests: [
    "Productivity applications",
    "Educational technology",
    "Generative AI",
    "Interactive 3D experiences",
  ],
};

export const sections: PortfolioSection[] = [
  {
    id: "welcome",
    title: "Welcome",
    room: "Reception Lobby",
    description: "Welcome to Harsh Kumar's connected portfolio world.",
    details: [
      "Developer",
      profile.location,
      "A building directory and interactive wayfinding map are available in the lobby.",
    ],
  },
  {
    id: "about",
    title: "About",
    room: "Biography Room",
    description: profile.introduction,
    details: profile.interests,
  },
  {
    id: "education",
    title: "Education",
    room: "Academic Exhibition",
    description: "Amritsar Group of Colleges (AGC) · Amritsar, Punjab",
    details: [
      "Master of Computer Applications (MCA)",
      "2025–2027 (Expected)",
      "Certification: Artificial Intelligence & Machine Learning",
      "Internshala Trainings · Six-week training program · July 2026",
      "Recognised as a Top Performer in the training program.",
    ],
  },
  {
    id: "experience",
    title: "Experience",
    room: "Professional Workstations",
    description: "Two distinct workstations at Amritsar Group of Colleges.",
    details: [
      "AI Content Creator · Digital Cell · July 2026–Present",
      "Manual Software Tester · July 2026–October 2026",
    ],
  },
  {
    id: "skills",
    title: "Skills",
    room: "Technology Laboratory",
    description: "Interactive technology laboratory and skills directory.",
    details: [
      "Programming languages",
      "Frameworks and development tools",
      "Artificial intelligence",
      "Software testing",
    ],
  },
  {
    id: "projects",
    title: "Projects",
    room: "Project Exhibition Wing",
    description:
      "Enter the projects lobby first, then walk into one of three independent project rooms.",
    details: [
      "Project Room 01 · ReGet — Focus & App Blocker",
      "Project Room 02 · Vision Class — Educational Application",
      "Project Room 03 · AGC 3D Game — Virtual Campus Exploration",
    ],
  },
  {
    id: "contact",
    title: "Contact & CV",
    room: "Professional Contact Lounge",
    description: "Professional contact links and a printable resume terminal.",
    details: [
      profile.email,
      `LinkedIn · ${profile.linkedinHandle}`,
      `GitHub · ${profile.githubHandle}`,
    ],
  },
];

export const experience = [
  {
    title: "AI Content Creator",
    organization: "Amritsar Group of Colleges — Digital Cell",
    location: "Amritsar, Punjab",
    dates: "July 2026–Present",
    responsibilities: [
      "Create AI-generated cinematic videos and digital creatives for institutional branding.",
      "Develop AI prompts, creative concepts, and visual storytelling for digital marketing campaigns.",
    ],
  },
  {
    title: "Manual Software Tester",
    organization: "Amritsar Group of Colleges (AGC)",
    location: "Amritsar, Punjab",
    dates: "July 2026–October 2026",
    project: "University Management System (umsagc.in)",
    responsibilities: [
      "Performed manual testing to identify functional and usability issues.",
      "Tested application modules, user workflows, and interface functionality.",
      "Identified, documented, and reported software defects.",
      "Supported software quality assurance and application reliability.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming languages",
    icon: "</>",
    skills: ["Dart", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Frameworks & development tools",
    icon: "⌘",
    skills: [
      "Flutter",
      "Firebase",
      "Android Studio",
      "VS Code",
      "GitHub",
      "AdMob",
    ],
  },
  {
    title: "Artificial intelligence",
    icon: "✳",
    skills: [
      "AI-assisted development",
      "Prompt Engineering",
      "Generative AI",
    ],
  },
  {
    title: "Software testing",
    icon: "✓",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Bug Reporting",
      "Debugging",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "reget",
    title: "ReGet — Focus & App Blocker",
    shortTitle: "ReGet",
    room: "Project Room 01",
    description:
      "Android productivity application featuring focus timers, app blocking, and productivity analytics.",
    stack: "Flutter · Dart · Firebase · AI-Assisted Development",
    features: [
      "Developed an Android productivity application featuring focus timers, app blocking, and productivity analytics.",
      "Leveraged AI-assisted development for feature implementation, debugging, and Firebase and AdMob integration.",
    ],
    link: links.reget,
    mediaNote:
      "No approved application screenshots or demonstration video were supplied. This display is clearly presented as a procedural 3D exhibit, not a product screenshot.",
  },
  {
    id: "vision-class",
    title: "Vision Class — Educational Application",
    shortTitle: "Vision Class",
    room: "Project Room 02",
    description:
      "Educational application featuring MCQ-based learning and daily practice.",
    stack: "AI-Assisted Development",
    features: [
      "Developed an educational application featuring MCQ-based learning and daily practice.",
      "Utilised AI tools for application development, UI implementation, and AdMob integration.",
    ],
    mediaNote:
      "No approved application screenshots or demonstration video were supplied.",
  },
  {
    id: "agc-3d-game",
    title: "AGC 3D Game — Virtual Campus Exploration",
    shortTitle: "AGC 3D Game",
    room: "Project Room 03",
    description:
      "Interactive 3D campus exploration game using AI-assisted development.",
    stack: "AI-Assisted Development",
    features: [
      "Developing an interactive 3D campus exploration game using AI-assisted development.",
      "Leveraging AI tools for realistic environment design, character movement, and immersive navigation.",
    ],
    status: "In Development",
    mediaNote:
      "No verified campus model or gameplay capture was supplied. The exhibit uses an explicitly labelled procedural blockout, not claimed campus architecture.",
  },
];

export const certification = {
  title: "Artificial Intelligence & Machine Learning",
  provider: "Internshala Trainings",
  program: "Six-Week Training Program",
  date: "July 2026",
  recognition: "Recognised as a Top Performer in the training program.",
};
