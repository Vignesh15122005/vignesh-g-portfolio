import restaurant from "@/assets/restaurant.webp";
import tasks from "@/assets/task-board.webp";
import rag from "@/assets/rag-hub.webp";
import chipcomm from "@/assets/chipcomm.webp";

export const navItems = ["Work", "Services", "Process", "About", "Experience", "Skills", "Contact"];
export const topmate = "https://topmate.io/vignesh_g46/";
export const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/vignesh-g-0331a8294/"],
  ["GitHub", "https://github.com/vigneshrmkec27"],
  ["LeetCode", "https://leetcode.com/u/Vignesh_9055/"],
  ["GeeksforGeeks", "https://www.geeksforgeeks.org/profile/vigneshzwax"],
  ["Topmate", topmate],
  ["WhatsApp", "https://wa.me/918148318349"],
] as const;
export const projects = [
  { title: "Restaurant Website", summary: "A responsive website for a restaurant, with menu, reservations, and location.", description: "A clean, fast restaurant site that makes the menu easy to scan and reservations easy to make, on any phone.", tags: ["HTML", "CSS", "JavaScript"], image: restaurant, alt: "Sunlit restaurant interior with linen tables and wooden chairs.", repository: "", live: "https://horizon-five-navy.vercel.app/" },
  { title: "Task Management System", summary: "A secure backend for task management, built with Spring Boot.", description: "REST APIs with authentication, password hashing, priority-based tasks, and a CI/CD pipeline that deploys to AWS EC2.", tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "AWS EC2", "GitHub Actions"], image: tasks, alt: "Illustrative task management board with to-do, in-progress and done columns.", repository: "https://github.com/vigneshrmkec27/task-management-system", live: "" },
  { title: "RAG-Hub", summary: "Document question answering with cited sources.", description: "Upload documents, ask questions, and get answers that point back to the exact passages they came from. Built on chunking, semantic search, and a vector store.", tags: ["Python", "LangChain", "Gemini 2.5 Flash", "ChromaDB"], image: rag, alt: "Illustrative RAG-Hub interface with an answer, numbered citations and a source panel.", repository: "https://github.com/vigneshrmkec27/RAG-Hub", live: "" },
  { title: "ChipComm’25 Symposium Website", summary: "A responsive event website for a technical symposium.", description: "A multi-page event site with schedule navigation, a live countdown, and motion, built by a four-person team for 150+ participants.", tags: ["HTML", "CSS", "JavaScript"], image: chipcomm, alt: "ChipComm’25 symposium homepage with the R.M.K. Engineering College header, glowing chip logo and navigation.", repository: "", live: "https://chipcomm25.web.app/" },
];
export const services = [
  ["Portfolio websites", "Personal sites for designers, developers, and freelancers. Clear structure, fast loading, and a layout that keeps your work in focus."],
  ["Business and brand websites", "Simple, professional sites for small businesses and independent brands, built to be found and easy to contact."],
  ["Web applications", "Responsive front ends and Java backends for tools that need to work every day, with clean APIs and tested deployments."],
  ["Reliable delivery", "Clear scope, a visible timeline, and code that is documented and deployable."],
] as const;
export const steps = [
  ["Discover", "Goals, audience, and content. One clear brief."],
  ["Design", "Layout and typography, reviewed with you before any code."],
  ["Build", "Responsive development, tested on real devices."],
  ["Launch", "Deployment, handover, and a short guide to update your content."],
] as const;
export const experience = [
  { date: "Jan 2026 — Jun 2026", role: "Campus Ambassador", organization: "GeeksforGeeks · Chennai, Remote", bullets: ["Promoted competitive programming and technical learning among students."] },
  { date: "Dec 2025 — Mar 2026", role: "Java Application Developer Intern", organization: "Infosys Springboard · Remote", bullets: ["Built a modular Task Management System backend with Java and Spring Boot.", "Implemented secure REST APIs for CRUD operations.", "Tested endpoints with Postman."] },
  { date: "Jan 2026 — Aug 2026", role: "Launchpad Trainee", organization: "PwC", bullets: ["Professional development through the PwC Launchpad program."] },
  { date: "May 2025 — Jun 2025", role: "Internship Trainee", organization: "Tube Investments of India Limited · Tiruttani, Tamil Nadu · On-site", bullets: ["Analyzed SCADA systems and industrial sensor data.", "Studied PLC concepts, industrial sensors, and manufacturing process workflows."] },
  { date: "Jul 2024 — Apr 2025", role: "Campus Ambassador", organization: "E-Cell, IIT Bombay · Remote", bullets: ["Promoted entrepreneurship and student engagement initiatives."] },
];
export const skills = [
  ["Languages", "Java · SQL"],
  ["Backend", "Spring Boot · Spring Data JPA · REST APIs · MySQL"],
  ["Cloud and DevOps", "AWS EC2 · S3 · IAM · VPC · RDS · Lambda · GitHub Actions · CI/CD"],
  ["Frontend and design", "HTML · CSS · JavaScript · Responsive design · UI layout"],
  ["Core", "Data Structures and Algorithms · Object-Oriented Programming · Computer Networking"],
  ["AI", "Retrieval-Augmented Generation · LangChain · Gemini · ChromaDB · Prompt engineering"],
  ["Developer tools", "Git · GitHub · Postman · IntelliJ IDEA · VS Code"],
] as const;