// ============================================================
// portfolioData.js — Single source of truth for all portfolio content.
// Edit this file to update your portfolio information.
// ============================================================

export const personalInfo = {
  name: "Prashant Patole",
  initials: "PP",
  profileImage: "/profile.jpg",
  profession: "Java Developer | Aspiring Java Full Stack Developer",
  location: "Maharashtra, India",
  email: "prashantpatole04@gmail.com",
  linkedIn: "https://linkedin.com/in/prashant-patole",
  github: "https://github.com/Prashant1213",
  leetcode: "https://leetcode.com/u/prashantpatole1212/",
  resumePath: "/PrashantPatole_Resume.pdf",
};

export const heroData = {
  greeting: "Hi, I'm Prashant Patole.",
  headline: "Java Developer building practical software solutions.",
  description:
    "I'm a Computer Science graduate passionate about Java development, problem solving, and building useful applications with modern web technologies.",
  roles: ["Java Developer", "Web Developer", "Backend Developer", "Full Stack Developer"],
  techHighlights: ["Java", "Spring Boot", "React", "Html", "CSS", "Javascript", "MySQL", "Postgresql", "Git"],
};

export const aboutData = {
  title: "About Me",
  paragraphs: [
    "I'm a B.Tech graduate in Computer Science and Engineering from SKN Sinhgad College of Engineering, Pandharpur, with a CGPA of 9.59. My academic journey has strengthened my foundation in programming, data structures, algorithms, and software development principles.",
    "I'm passionate about Java development and building practical software solutions. I enjoy working on projects that solve real-world problems, whether it's developing backend systems, creating full-stack web applications, or exploring new technologies.",
    "Currently, I'm focused on growing as a Java Full Stack Developer, deepening my skills across backend and frontend technologies to create complete, production-ready applications.",
  ],
};

export const skillsData = [
  {
    category: "Programming",
    skills: [
      { name: "Java", icon: "Code2" },
      { name: "Spring Boot", icon: "Code2" },
      { name: "Object-Oriented Programming", icon: "Boxes" },
      { name: "Data Structures & Algorithms", icon: "Binary" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "SQL", icon: "Database" },
      { name: "MySQL", icon: "DatabaseZap" },
      { name: "PostgreSQL", icon: "Database" }
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: "FileCode2" },
      { name: "CSS", icon: "Paintbrush" },
      { name: "JavaScript", icon: "Braces" },
      { name: "React.js", icon: "Atom" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "VS Code", icon: "MonitorSmartphone" },
    ],
  },
];

export const projectsData = [
  {
    title: "Smart SpeakUp Application",
    description:
      "Developed an AI-powered Android application to improve English speaking and communication skills. Provided real-time, personalized feedback on pronunciation, grammar, and fluency using AI technologies. Integrated Speech-to-Text API to convert spoken responses into text for analysis. Generated personalized feedback reports to help users improve their speaking confidence, accuracy, and communication skills.",
    tags: ["Java", "Android Studio", "XML", "Firebase", "Groq AI API", "Google Speech-to-Text API", "Dictionary API"],
    icon: "Mic",
    // TODO: Replace with actual GitHub repository URL
    github: "https://github.com/Prashant1213",
    // TODO: Add live demo URL if deployed
    liveDemo: null,
  },
  {
    title: "Smart Farm Management System",
    description:
      "Developed a Flutter-based mobile application for farmers to manage crop records, plots, pesticide schedules, and fertilizer usage. Implemented offline data storage and CRUD operations for efficient crop and input management without internet connectivity. Integrated PDF report generation to create and export detailed summaries of farming activities and expenses.",
    tags: ["Java", "Android Studio", "XML", "Flutter", "Dart", "Firebase", "PDF API"],
    icon: "Sprout",
    // TODO: Replace with actual GitHub repository URL
    github: "https://github.com/Prashant1213/farmers-diary-flutter",
    // TODO: Add live demo URL if deployed
    liveDemo: null,
  },
  {
    title: "Food Appointment System",
    description:
      " Developed a full-stack web application that enables users to book food appointments, browse menu items, manage bookings, and make online payments. The project includes secure user authentication, role-based access for different users, and Razorpay payment integration. The main goal is to simplify food booking and appointment management through a user-friendly, secure, and efficient platform.",
    tags: ["Java", "Spring Boot", "React Js", "ClCloudinary", "MySQL", "Razorpay", "JWT"],
    icon: "UtensilsCrossed",
    // TODO: Replace with actual GitHub repository URL
    github: "https://github.com/Prashant1213/FoodAppointmentSystem",
    // TODO: Add live demo URL if deployed
    liveDemo: "https://food-appointment-system.vercel.app",
  },
  {
    title: "HelpHub",
    description:
      "Developed a responsive frontend for HelpHub, a community-based platform designed to connect people who need assistance with volunteers willing to help. The interface allows users to explore help requests, browse categories such as food, medical assistance, education, transportation, and blood donation, and view request details. It includes intuitive navigation, user dashboards, request management interfaces, and login and registration pages to provide a smooth and user-friendly experience.",
    tags: ["HTML", "CSS", "Javascript"],
    icon: "Sprout",
    // TODO: Replace with actual GitHub repository URL
    github: "https://github.com/Prashant1213/Helphub-Frontend",
    // TODO: Add live demo URL if deployed
    liveDemo: null,
  },
];

export const experienceData = [
  {
    role: "Full Stack Java Developer Intern",
    organization: "QSpiders - Software Testing Training Institute, Wakad, Pune",
    // TODO: Replace with actual internship dates when available
    period: "Dec 2025 – July 2026",
    description:
      "Completed hands-on training in Java, SQL, HTML, CSS, JavaScript, and software development concepts. Solved coding problems and developed mini applications to strengthen programming and problem-solving skills. Gained practical experience in software development, testing, debugging, and application maintenance using industry-standard tools and practices.",
    technologies: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "SQL", "MySQL"],
  },
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "SKN Sinhgad College of Engineering, Pandharpur",
    cgpa: "9.59",
    // TODO: Replace with actual graduation year
    year: "2026",
    highlights: [
      "Strong foundation in computer science fundamentals",
      "Focus on programming, data structures, and algorithms",
      "Practical project experience in software development",
    ],
  },
];

export const codingProfilesData = [
  {
    platform: "GitHub",
    url: "https://github.com/Prashant1213",
    icon: "Github",
    description: "Open source projects and code repositories",
    color: "from-gray-700 to-gray-900",
  },
  {
    platform: "LeetCode",
    url: "https://leetcode.com/u/prashantpatole1212/",
    icon: "Code2",
    description: "Problem solving and competitive programming practice",
    color: "from-amber-500 to-orange-600",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Coding Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
];
