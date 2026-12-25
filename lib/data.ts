export type ProjectLink = { label: string; href: string; kind: "live" | "code" }

export type Project = {
  title: string
  tag: string
  course?: string
  bullets: string[]
  tech: string[]
  links: ProjectLink[]
  image?: { src: string; alt: string; fit?: "cover" | "contain"; bg?: string }
}

export type ProjectGroup = {
  heading: string
  blurb: string
  projects: Project[]
}

export const profile = {
  name: "Raphael Andrei Abad",
  nickname: "Andrei",
  email: "raphaelandreiabad@gmail.com",
  linkedin: "https://www.linkedin.com/in/raphaelandreiabad/",
  linkedinLabel: "linkedin.com/in/raphaelandreiabad",
  github: "https://github.com/Nyakiraa",
  githubLabel: "github.com/Nyakiraa",
  school: "Ateneo de Naga University",
  city: "Naga City, Philippines",
  degree: "Bachelor of Science in Information Technology",
  summary:
    "BS Information Technology student at Ateneo de Naga University with coursework in programming, database systems, networking, web technologies, information security and quality management. I build capstone-level systems, produce system design diagrams and documentation, and run hands-on security and software testing labs.",
  goal: "Seeking an entry-level IT role, internship or on-the-job training placement where I can apply and grow these skills.",
}

export const projectGroups: ProjectGroup[] = [
  {
    heading: "Web and mobile apps",
    blurb: "Systems I designed and built, from my capstone to mobile apps and a client-server game.",
    projects: [
      {
        title: "CaterFlex",
        tag: "Capstone",
        course: "Web-Based Catering and Meal Prep Management System",
        bullets: [
          "Designed a multi-operator catering platform with a MacroFlex module that evaluates ingredient stock sufficiency.",
          "Wrote functional requirements in “The system shall...” format and produced the ERD, Level 0 and Level 1 DFDs, Use Case and Activity diagrams.",
          "Defended successfully and revised the system and manuscript against panel recommendations.",
        ],
        tech: ["ERD", "DFD", "Use Case", "Activity Diagram", "Requirements"],
        image: { src: "/caterflex.webp", alt: "CaterFlex logo", fit: "contain", bg: "#14171a" },
        links: [
          { label: "Live site", href: "https://caterflex.vercel.app/", kind: "live" },
          { label: "Source", href: "https://github.com/akumabaito-beep/CaterFlex", kind: "code" },
        ],
      },
      {
        title: "EvenTory",
        tag: "Web platform",
        course: "Booking and Service Management Platform",
        bullets: [
          "Web-based platform for event businesses such as caterers, covering booking requests with available dates and dynamic pricing.",
          "Supports catering packages, customization requests with admin approval, and payment and balance tracking.",
          "Includes an admin dashboard for monitoring bookings, items, packages and key business metrics.",
        ],
        tech: ["Web app", "Booking", "Admin dashboard"],
        image: { src: "/eventory.webp", alt: "EvenTory logo and tagline: Make Your Event Unforgettable", fit: "cover" },
        links: [
          { label: "Live site", href: "https://even-tory.vercel.app/", kind: "live" },
          { label: "Source", href: "https://github.com/Nyakiraa/eventory_", kind: "code" },
        ],
      },
      {
        title: "Saute-Simmer",
        tag: "Mobile + web",
        course: "Catering Service Mobile App and Website",
        bullets: [
          "Built a catering service platform similar to CaterFlex, with the mobile app developed in Flutter.",
        ],
        tech: ["Flutter", "Next.js", "Tailwind CSS", "Supabase", "Vercel"],
        links: [
          { label: "Live site", href: "https://saute-simmer-website.vercel.app/", kind: "live" },
          { label: "Website code", href: "https://github.com/Nyakiraa/Saute-Simmer-Website", kind: "code" },
          { label: "Mobile code", href: "https://github.com/Nyakiraa/Saute-Simmer-Mobile", kind: "code" },
        ],
        image: { src: "/sns.jpg", alt: "Saute-Simmer website screenshot" },
      },
      {
        title: "Golden Bites",
        tag: "Mobile app",
        bullets: [
          "Built a food ordering app for school canteens, similar to foodpanda or Grab, using React Native.",
        ],
        tech: ["React Native"],
        image: { src: "/golden-bites.webp", alt: "Golden Bites logo", fit: "cover" },
        links: [{ label: "Source", href: "https://github.com/Nyakiraa/Golden_Bites", kind: "code" }],
      },
      {
        title: "Adnu-Payment-System",
        tag: "Web app",
        bullets: ["Built a website for paying tuition and other school fees using Django and PostgreSQL."],
        tech: ["Django", "Python", "PostgreSQL"],
        links: [{ label: "Source", href: "https://github.com/Nyakiraa/Adnu-Payment-System", kind: "code" }],
        image: { src: "/adnupayment.png", alt: "Adnu Payment System screenshot" },
      },
      {
        title: "Snake Up The Word",
        tag: "Game",
        bullets: [
          "Built a two-player guessing board game on a 10x10 board in C on Linux, with client-server communication (player 1 as client, player 2 as server).",
        ],
        tech: ["C", "Sockets", "Linux"],
        links: [{ label: "Source", href: "https://github.com/Nyakiraa/Snake-Up-The-Word", kind: "code" }],
        image: { src: "/game.png", alt: "Snake Up The Word game screenshot" },
      },
    ],
  },
  {
    heading: "Security, testing and data",
    blurb: "Hands-on labs and reports from my information assurance, quality management and data science courses.",
    projects: [
      {
        title: "Wazuh SIEM and IDS Security Lab",
        tag: "Security",
        course: "Information Assurance and Security 2",
        bullets: [
          "Deployed a multi-agent Wazuh environment with custom detection rules mapped to MITRE ATT&CK.",
          "Produced the lab report and presentation deck.",
        ],
        tech: ["Wazuh", "SIEM", "IDS", "MITRE ATT&CK"],
        links: [],
      },
      {
        title: "Manual Functional Testing: AutomationExercise.com",
        tag: "QA",
        course: "Quality Management",
        bullets: [
          "Wrote a test plan, module map and test cases across six feature areas, tagged by testing technique, with a peer review.",
        ],
        tech: ["Test plan", "Test cases", "Manual testing"],
        links: [],
      },
      {
        title: "Causes of Death Data App",
        tag: "Data",
        course: "Data Science",
        bullets: [
          "Built a five-visualization Shiny (R) dashboard and project report using a global causes-of-death dataset.",
        ],
        tech: ["R", "Shiny"],
        links: [],
      },
    ],
  },
  {
    heading: "Systems design",
    blurb: "Architecture and documentation work for a group project.",
    projects: [
      {
        title: "Billing and Finance Subsystem",
        tag: "Group project",
        course: "Systems Integration and Architecture",
        bullets: [
          "Produced DFDs, architecture diagrams, JSON data structures and UI prompts for a Smart Healthcare Management group project.",
        ],
        tech: ["DFD", "Architecture diagrams", "JSON"],
        links: [
          { label: "Live site", href: "https://billing-finance.vercel.app/", kind: "live" },
          { label: "Source", href: "https://github.com/AKUMAZI/Billing-Finance", kind: "code" },
        ],
      },
    ],
  },
]

export const skillGroups: { title: string; subtitle: string; items: string[] }[] = [
  {
    title: "Programming",
    subtitle: "Languages and concepts",
    items: ["C++", "C", "Python", "R (Shiny)", "Object-oriented programming", "Data structures and algorithms"],
  },
  {
    title: "Apps and web",
    subtitle: "Frameworks used in my projects",
    items: ["Next.js", "Django", "Flutter", "React Native", "Tailwind CSS", "Supabase"],
  },
  {
    title: "Databases",
    subtitle: "Data design",
    items: ["Relational design", "ERD modeling", "Advanced database systems", "PostgreSQL"],
  },
  {
    title: "Systems and networking",
    subtitle: "Infrastructure",
    items: ["Operating systems", "Computer networking", "Systems administration"],
  },
  {
    title: "Security",
    subtitle: "Detection and monitoring",
    items: ["Wazuh SIEM/IDS", "Custom detection rules", "MITRE ATT&CK mapping"],
  },
  {
    title: "Quality assurance",
    subtitle: "Testing",
    items: ["Test planning", "Test case design", "Manual functional testing"],
  },
  {
    title: "Documentation and design",
    subtitle: "Diagrams and writing",
    items: ["draw.io (ERD, DFD, UML)", "LaTeX", "Technical writing", "Requirements analysis"],
  },
]

export const keyCoursework = [
  "Advanced Database Systems",
  "Information Assurance and Security 1 and 2",
  "Systems Integration and Architecture",
  "Quality Management",
  "Computer Networking 1 and 2",
  "Operating Systems",
  "Web Systems and Technologies",
  "Algorithms and Data Structures",
  "Object-Oriented Programming",
  "IT Capstone Project 1",
]

export const coursework = [
  "Fundamentals of Programming",
  "Intermediate Programming",
  "Object-Oriented Programming",
  "Algorithms and Data Structures",
  "Information Management",
  "Advanced Database Systems",
  "Human Computer Interaction",
  "Computer Networking 1 and 2",
  "Operating Systems",
  "Trends in Application Development",
  "Integrative Programming and Technologies 1 and 2",
  "Web Systems and Technologies",
  "Systems Administration and Maintenance",
  "Information Assurance and Security 1 and 2",
  "Systems Integration and Architecture",
  "Quality Management",
  "Research Methods",
  "Platform Technologies",
  "Technopreneurship for IT Professionals",
  "IT Capstone Project 1",
]
