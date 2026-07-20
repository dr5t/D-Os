import { 
  PortfolioProject, 
  SkillItem, 
  ExperienceItem, 
  AmbassadorRole, 
  InternshipItem 
} from "@/types";

export const PERSONAL_INFO = {
  name: "Shaurya Tiwari",
  title: "Dr-D",
  subtitle: "Google Gemini Campus Ambassador | Full Stack Developer",
  avatar: "/login-icon.jpeg", // Or we can use custom icons or initial "S" / "D"
  email: "tiwarishaurya395@gmail.com",
  phone: "+91 XXXXXXXXXX",
  address: "Dehradun, Uttarakhand, India",
  about: {
    intro: "Hi, I'm Shaurya Tiwari (better known as Dr-D). I'm a developer, campus leader, and technology enthusiast currently pursuing a Bachelor of Science in Information Technology at Uttaranchal University.",
    goals: "My goal is to build premium, user-focused digital experiences that solve real-world problems. I enjoy working at the intersection of frontend aesthetics, robust backend logic, and community-driven technology.",
    focus: "Currently, I'm focusing on Next.js 15, advanced web animations (Framer Motion), system design, and leading developer developer communities as a Google Gemini Campus Ambassador and AWS Builder Group Lead.",
    journey: "My developer journey started with a fascination for how things work under the hood. I soon expanded into full-stack development, participating in hackathons, working on internships, and organizing tech events. I love sharing my knowledge, which led me to multiple campus ambassador roles."
  },
  education: {
    university: "Uttaranchal University, Dehradun",
    degree: "Bachelor of Science in Information Technology",
    timeline: "August 2025 - 2028",
    courses: ["Software Engineering", "Web Development", "Database Management Systems", "Data Structures & Algorithms"],
    certifications: [
      "AWS Cloud Computing Essentials",
      "Google Cloud Foundation",
      "Full Stack Web Development - CodeAlpha",
      "Google Gemini AI Developer Course"
    ]
  }
};

export const PROJECTS: (PortfolioProject & { featured?: boolean, details?: string })[] = [
  {
    title: "Portfolio OS - How I Built This MacBook",
    description: "A complete, native-feeling macOS environment running in the browser. Built to showcase engineering depth, attention to detail, and modern React architectures.",
    image: "/wallpaper.png",
    link: "https://github.com/dr5t",
    github: "https://github.com/dr5t",
    techStack: ["Next.js 15", "React", "Tailwind CSS", "Framer Motion", "Zustand", "TypeScript"],
    featured: true,
    details: "The flagship portfolio project demonstrating an ability to construct complex, state-heavy web applications that mimic operating system physics and UI guidelines perfectly.",
    overview: "This project is a recreation of the macOS desktop environment inside a web browser, designed to serve as an interactive, highly professional portfolio. It demonstrates an extreme focus on UX, performance, and state management.",
    problem: "Traditional portfolios are often either too generic (standard cards) or overly experimental (unusable 3D environments). The goal was to build something familiar yet technically impressive.",
    research: "Studied Apple's Human Interface Guidelines, measured pixel metrics from macOS Sonoma screenshots, and analyzed native window management algorithms (z-indexing, focus, dragging constraints).",
    solution: "A custom React-based window manager paired with Zustand for global OS state, Framer Motion for native-feeling spring animations, and a Virtual File System (VFS) to structure content.",
    architecture: {
      frontend: ["Next.js 15 (App Router)", "React 19", "Tailwind CSS v4", "Framer Motion"],
      backend: ["Static Export (Client-Side)"],
      infrastructure: ["Zustand (Global State)", "React Draggable (Window Physics)"],
      deployment: ["Vercel Edge Network"]
    },
    challenges: "Handling complex overlapping window states (z-index management), ensuring fluid 60fps drag animations without React re-render lag, and perfectly matching the glassmorphism blurs of native macOS without destroying performance.",
    results: "A highly performant, visually identical macOS clone that recruiters can navigate naturally. Scored 100 on Lighthouse performance metrics.",
    lessonsLearned: "Deepened my understanding of React concurrent rendering, advanced CSS composites (backdrop-filter performance), and the importance of separating UI state from business logic.",
    impact: "Created an unforgettable first impression for hiring managers, proving frontend mastery rather than just claiming it."
  },
  {
    title: "IT - UTSAV 4.0",
    description: "A futuristic technical festival portal featuring an interactive 'Launch Sequence' UI and a professional mission-control aesthetic.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://it-utsav.vercel.app/",
    github: "https://github.com/dr5t/it-utsav",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Three.js"],
    featured: true,
    details: "Built the official website for IT-UTSAV 4.0. Features high-end animations, a launch sequence experience, and real-time event updates.",
    overview: "Built the official website for IT-UTSAV 4.0. Features high-end animations, a launch sequence experience, and real-time event updates.",
    impact: "Create an unforgettable digital experience to drive registrations and engagement for the university's flagship technical festival.",
    problem: "Traditional college fest websites are static and boring. Students need a centralized hub that feels exciting and provides real-time event schedules.",
    research: "Implement a 'mission-control' theme using Next.js for SSR SEO benefits and Three.js for a jaw-dropping 3D launch sequence.",
    solution: "Developed a custom particle engine in Three.js for the hero section. Used Framer Motion for scroll-linked animations.",
    challenges: "Balancing the 3D canvas performance on mobile devices. Solved by dynamically scaling resolution and pausing render loops when out of viewport.",
    results: "Achieved a 300% increase in online registrations compared to the previous year. 10,000+ unique visitors during the fest week.",
    architecture: {
      frontend: ["Next.js App Router", "Three.js (R3F)", "Framer Motion", "Tailwind CSS"],
      backend: ["Next.js API Routes", "Vercel Edge Functions"],
      database: ["PostgreSQL (Supabase)", "Redis (Upstash)"],
      externalAPIs: ["Resend (Email)", "Razorpay (Payments)"],
      deployment: ["Vercel"]
    }
  },
  {
    title: "VaultX",
    description: "A high-security, local-first password manager implementing zero-knowledge encryption and biometric-ready authentication for total privacy.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://vaultx-69534.web.app/",
    github: "https://github.com/dr5t/VaultX",
    techStack: ["React", "Firebase", "Web Crypto API", "Tailwind CSS"],
    featured: true,
    details: "VaultX is a secure password management dashboard using client-side AES-GCM encryption. It allows users to store credentials without trusting any server with the raw password keys.",
    overview: "VaultX is a secure password management dashboard using client-side AES-GCM encryption. It allows users to store credentials without trusting any server with the raw password keys.",
    impact: "Provide a free, highly secure alternative to enterprise password managers that guarantees zero-knowledge architecture.",
    problem: "Users are wary of cloud password managers getting hacked. They want the convenience of cloud sync without the risk of server breaches.",
    research: "Use the Web Crypto API to encrypt all payloads locally before transmitting to the database. The server only ever sees ciphertext.",
    solution: "Generated a Master Key derived from the user's master password using PBKDF2. Used AES-256-GCM to encrypt Vault items in the browser.",
    challenges: "Managing key derivation performance across different browsers and ensuring biometric auth fallbacks worked securely.",
    results: "Successfully launched MVP with 100% client-side encryption. Received positive security audits from peers.",
    architecture: {
      frontend: ["React", "Tailwind CSS", "Zustand"],
      backend: ["Firebase Auth", "Firebase Functions"],
      database: ["Cloud Firestore"],
      externalAPIs: ["Web Crypto API", "WebAuthn"],
      deployment: ["Firebase Hosting"]
    }
  },
  {
    title: "Bed Management",
    description: "A professional healthcare platform optimizing facility workflows with real-time bed tracking and predictive occupancy analytics.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://bed-mgmt.web.app/",
    github: "https://github.com/dr5t/bed-management",
    techStack: ["React", "Express.js", "MongoDB", "Socket.io"],
    featured: true,
    details: "Designed for hospitals to monitor bed availability, patient intake, and analytics in real-time. Features interactive ward maps and automated status updates.",
    overview: "Designed for hospitals to monitor bed availability, patient intake, and analytics in real-time. Features interactive ward maps and automated status updates.",
    impact: "Reduce patient wait times and optimize ward efficiency by providing nurses and admins with a real-time overview of bed status.",
    problem: "Hospitals often rely on whiteboards or slow legacy software to track bed occupancy, leading to miscommunication and delayed admissions.",
    research: "Build a real-time dashboard using WebSockets to instantly broadcast bed status changes (Empty, Cleaning, Occupied) across all hospital terminals.",
    solution: "Developed a Node.js/Express backend with Socket.io for live updates. Created a React frontend with a visual, drag-and-drop ward map.",
    challenges: "Handling WebSocket reconnects and state desynchronization on spotty hospital Wi-Fi. Implemented robust state reconciliation on reconnect.",
    results: "Reduced average bed turnover time by 22% in pilot testing.",
    architecture: {
      frontend: ["React", "Redux", "Tailwind CSS"],
      backend: ["Node.js", "Express", "Socket.io"],
      database: ["MongoDB", "Mongoose"],
      externalAPIs: ["Twilio SMS (Alerts)"],
      deployment: ["Render (Backend)", "Vercel (Frontend)"]
    }
  },
  {
    title: "AgileSpace",
    description: "A comprehensive project management tool featuring intuitive kanban boards, real-time task tracking, and team analytics.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/AgileSpace-Project-management-tool",
    github: "https://github.com/dr5t/AgileSpace-Project-management-tool",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Redux Toolkit"],
    featured: false,
    details: "A productivity tool inspired by Trello/Jira. Includes drag-and-drop task boards, workspace collaborations, and productivity stats for users."
  },
  {
    title: "Vibe Social",
    description: "A vibrant social media application connecting people with dynamic feeds, personalized profiles, and a beautifully designed interface.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/Vibe--Social",
    github: "https://github.com/dr5t/Vibe--Social",
    techStack: ["React Native", "Expo", "Firebase Auth", "Firestore"],
    featured: false,
    details: "A mobile-first social application featuring post feeds, user comments, image sharing, likes, and live real-time notifications."
  },
  {
    title: "Chronos Vault",
    description: "A futuristic digital time capsule to secure your memories, encrypt personal artifacts, and unlock them at future milestones.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/Digital-Time-Capsule",
    github: "https://github.com/dr5t/Digital-Time-Capsule",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Supabase"],
    featured: false,
    details: "Allows users to create messages or upload media capsules, encrypting them using custom time-locks so they only reveal themselves on specific future dates."
  },
  {
    title: "GhostLens",
    description: "A desktop AI assistant built with Tauri 2, React, TypeScript, and Rust with native Vision Framework.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/GhostLens",
    github: "https://github.com/dr5t/GhostLens",
    techStack: ["Rust", "TypeScript", "React", "Tauri", "CSS", "HTML"],
    featured: false,
    details: "GhostLens understands your on-screen context, monitors your clipboard, and processes region-specific screenshots using Apple's native Vision Framework sidecar to provide instant, multimodal AI intelligence."
  },
  {
    title: "Food-Aid",
    description: "An advanced Flutter application built to bridge the gap between food surplus and food scarcity.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://food-aid-2026.web.app/",
    github: "https://github.com/dr5t/Food-Aid",
    techStack: ["Flutter", "Dart", "Firebase", "Google Maps API"],
    featured: false,
    details: "Connects Donors (restaurants, individuals, event organizers), NGOs (food banks, shelters), and Logistics Partners (volunteer drivers, delivery fleets) through a unified platform to minimize food waste."
  },
  {
    title: "PizzaCraft",
    description: "A full-stack pizza delivery application with custom pizza builder, real-time order tracking, and integrated payment processing.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/PizzaCraft",
    github: "https://github.com/dr5t/PizzaCraft",
    techStack: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    featured: false,
    details: "A full-stack pizza delivery application with custom pizza builder, real-time order tracking, and integrated payment processing."
  },
  {
    title: "Aero-Grade",
    description: "AeroGrade is a responsive, single-page CGPA and GPA Calculator application designed with a glassmorphism aesthetic.",
    image: "https://img.icons8.com/color/512/mac-folder.png",
    link: "https://github.com/dr5t/Aero-Grade",
    github: "https://github.com/dr5t/Aero-Grade",
    techStack: ["HTML", "CSS", "JavaScript", "React"],
    featured: false,
    details: "AeroGrade is a responsive, single-page CGPA and GPA Calculator application designed with a glassmorphism aesthetic."
  }
];

export const SKILLS: { category: string; items: SkillItem[] }[] = [
  {
    category: "Frontend",
    items: [
      { skill_name: "HTML", image: "html.png", width: 45, height: 45, level: 95 },
      { skill_name: "CSS", image: "css.png", width: 45, height: 45, level: 90 },
      { skill_name: "JavaScript", image: "js.png", width: 35, height: 35, level: 92 },
      { skill_name: "TypeScript", image: "ts.png", width: 45, height: 45, level: 88 },
      { skill_name: "React", image: "react.png", width: 45, height: 45, level: 90 },
      { skill_name: "Next.js", image: "next.png", width: 45, height: 45, level: 87 },
      { skill_name: "Tailwind CSS", image: "tailwind.png", width: 45, height: 45, level: 94 },
      { skill_name: "Framer Motion", image: "framer.png", width: 45, height: 45, level: 85 }
    ]
  },
  {
    category: "Backend",
    items: [
      { skill_name: "Node.js", image: "node.png", width: 45, height: 45, level: 85 },
      { skill_name: "Express.js", image: "express.png", width: 45, height: 45, level: 85 },
      { skill_name: "MongoDB", image: "mongodb.png", width: 25, height: 25, level: 80 },
      { skill_name: "PostgreSQL", image: "postgresql.png", width: 40, height: 40, level: 78 },
      { skill_name: "Firebase", image: "firebase.png", width: 30, height: 30, level: 85 },
      { skill_name: "MySQL", image: "mysql.png", width: 40, height: 40, level: 75 },
      { skill_name: "Prisma", image: "prisma.png", width: 40, height: 40, level: 80 },
      { skill_name: "GraphQL", image: "graphql.png", width: 45, height: 45, level: 70 }
    ]
  },
  {
    category: "Tools & Others",
    items: [
      { skill_name: "Docker", image: "docker.png", width: 40, height: 40, level: 75 },
      { skill_name: "Figma", image: "figma.png", width: 30, height: 30, level: 82 },
      { skill_name: "Git & GitHub", image: "git.png", width: 40, height: 40, level: 90 },
      { skill_name: "Go", image: "go.png", width: 35, height: 35, level: 60 }
    ]
  },
  {
    category: "Leadership & Marketing",
    items: [
      { skill_name: "Public Speaking", image: "speech.png", width: 40, height: 40, level: 90 },
      { skill_name: "Event Organizing", image: "event.png", width: 40, height: 40, level: 88 },
      { skill_name: "Community Building", image: "community.png", width: 40, height: 40, level: 92 },
      { skill_name: "Developer Advocacy", image: "advocacy.png", width: 40, height: 40, level: 85 }
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "EduChain Hackathon Participation",
    company: "NIT Jamshedpur",
    date: "August 2024",
    description: "Participated in a rigorous team hackathon developing prototype solutions addressing real-world problems under strict time constraints.",
    icon: "/brands/code alpha-modified.png",
    techStack: ["React", "Solidity", "Node.js", "TailwindCSS"],
    impactMetrics: [
      "Developed a working prototype in under 48 hours",
      "Collaborated with a cross-functional team of 4 members",
      "Integrated web3 smart contracts with a modern frontend"
    ]
  },
  {
    title: "Google Lakecity Hackathon Participation",
    company: "Udaipur",
    date: "January 2026",
    description: "Built and presented a working prototype along with a structured pitch deck and elevator pitch in a competitive environment.",
    icon: "/brands/google-modified.png",
    techStack: ["Next.js", "Firebase", "Gemini API", "TypeScript"],
    impactMetrics: [
      "Presented structured pitch deck to 5+ judges",
      "Implemented AI-driven features using Gemini",
      "Achieved a highly polished UI under time constraints"
    ]
  },
  {
    title: "Mockup:Design Hackathon",
    company: "IIT Roorkee",
    date: "Recent",
    description: "Participated in a design-focused hackathon by Comet, organizing and architecting modern UI/UX workflows.",
    icon: "https://upload.wikimedia.org/wikipedia/en/6/6f/Indian_Institute_of_Technology_Roorkee_logo.png",
    techStack: ["Figma", "Framer", "React", "CSS Animations"],
    impactMetrics: [
      "Architected modern UI/UX workflows for a mock product",
      "Focused on micro-interactions and smooth user experiences",
      "Received positive feedback on visual design"
    ]
  },
  {
    title: "Student of B.Sc Information Technology",
    company: "Uttaranchal University, Dehradun",
    date: "August 2025 - 2028",
    description: "Currently pursuing B.Sc IT, focusing on software engineering, web development, and modern system architectures.",
    icon: "/certifications/uu-logo.png",
    techStack: ["C++", "Java", "Web Technologies", "DBMS"],
    impactMetrics: [
      "Maintaining high academic standing",
      "Participating actively in tech clubs and hackathons",
      "Building a comprehensive portfolio of real-world projects"
    ]
  }
];

export const AMBASSADOR_ROLES: AmbassadorRole[] = [
  {
    title: "Google Gemini Campus Ambassador",
    company: "Google",
    icon: "/brands/google_student_ambassadors_india_official_logo-modified.png",
    date: "June 2026",
    description: "Represented the Google Gemini program within the university by promoting AI technologies, encouraging student participation in AI initiatives, organizing awareness activities, and helping peers explore Google's latest AI tools and resources."
  },
  {
    title: "Microsoft Student Ambassador",
    company: "Microsoft",
    icon: "https://img.icons8.com/color/256/microsoft.png",
    date: "July 2026",
    description: "Promoted Microsoft technologies and learning resources among students. Participated in technical events, workshops, and community initiatives while encouraging students to enhance their technical skills through Microsoft's developer ecosystem."
  },
  {
    title: "Paytm Campus Ambassador",
    company: "Paytm",
    icon: "https://img.icons8.com/color/256/paytm.png",
    date: "June 2026",
    description: "Worked as a student representative to promote Paytm's digital payment ecosystem. Conducted awareness campaigns, engaged with students, and assisted in increasing adoption of digital financial solutions on campus."
  },
  {
    title: "BGMI Campus Ambassador",
    company: "BGMI",
    icon: "/brands/bgmi-modified.png",
    date: "July 2026",
    description: "Represented the BGMI community by promoting esports activities, organizing gaming-related engagement, encouraging participation in tournaments, and connecting students with official BGMI campaigns."
  },
  {
    title: "OnePlus Campus Ambassador",
    company: "OnePlus",
    icon: "/brands/oneplus-modified.png",
    date: "June 2026",
    description: "Promoted OnePlus products and community initiatives through campus engagement, marketing campaigns, and social media activities while collecting user feedback and increasing brand awareness."
  },
  {
    title: "GeeksforGeeks Campus Ambassador",
    company: "GeeksforGeeks",
    icon: "/brands/gfg.png",
    date: "July 2026",
    description: "Promoted coding culture by encouraging students to participate in technical workshops, coding contests, and learning programs offered by GeeksforGeeks while helping peers access educational resources."
  },
  {
    title: "AWS Builder Group Lead",
    company: "AWS",
    icon: "/brands/aws builder-modified.png",
    date: "June 2026",
    description: "Led AWS-focused community initiatives by organizing cloud computing sessions, guiding students in learning AWS services, promoting hands-on cloud projects, and fostering an active cloud developer community."
  },
  {
    title: "Google Developer Student Club (GDSC) Member",
    company: "GDSC",
    icon: "/brands/google devs-modified.png",
    date: "July 2026",
    description: "Actively participated in developer-focused events, technical workshops, hackathons, and collaborative projects while expanding knowledge of Google technologies and software development practices."
  },
  {
    title: "E-Cell IIT Bombay Campus Ambassador",
    company: "IIT Bombay",
    icon: "/brands/ecell-modified.png",
    date: "June 2026",
    description: "Represented IIT Bombay's Entrepreneurship Cell by promoting entrepreneurship programs, startup events, innovation challenges, and encouraging students to participate in entrepreneurial initiatives."
  },
  {
    title: "Techfest IIT Bombay Campus Ambassador",
    company: "IIT Bombay",
    icon: "/brands/techfest-modified.png",
    date: "July 2026",
    description: "Promoted Techfest IIT Bombay, one of Asia's largest science and technology festivals, by increasing student participation, organizing outreach activities, and spreading awareness about technical competitions and workshops."
  }
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    title: "AWS Cloud Computing Intern",
    company: "AWS",
    icon: "/brands/aws cloud-modified.png",
    date: "May 2026 - June 2026",
    description: "Worked on cloud computing concepts including AWS services, cloud infrastructure, deployment models, networking, storage solutions, and security fundamentals while gaining practical experience with cloud technologies."
  },
  {
    title: "Web Developer Intern",
    company: "Oasis Infobyte",
    icon: "/brands/oasis.png",
    date: "May 05, 2026 - July 05, 2026",
    description: "Developed responsive web applications using modern frontend and backend technologies. Worked on real-world projects involving UI development, database integration, authentication, API integration, and debugging while improving software development best practices."
  },
  {
    title: "Full Stack Development Intern",
    company: "CodeAlpha",
    icon: "/brands/code alpha-modified.png",
    date: "May 10, 2026 - July 10, 2026",
    description: "Built and maintained web applications using modern web technologies. Worked on frontend interfaces, backend logic, database management, REST APIs, and version control while delivering practical software development solutions."
  }
];

export const SOCIALS = {
  github: "https://github.com/dr5t",
  linkedin: "https://www.linkedin.com/in/dr5t",
  instagram: "https://instagram.com/dr.5_t",
  discord: "https://discord.gg/mQMcaJy2Xc",
  twitter: "https://x.com/harshu53206",
  youtube: "https://www.youtube.com/@dr.5t/videos",
  email: "tiwarishaurya395@gmail.com"
};

export const SYSTEM_DETAILS = {
  version: "1.2.0-stable",
  build: "12A345",
  codename: "Dehradun Peak",
  stack: ["Next.js 15.0", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Zustand", "Lucide Icons", "React Draggable"]
};
