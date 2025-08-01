export interface TeamMember {
  id: number;
  name: string;
  languages: string[];
  projects: Project[];
  email: string;
  github?: string;
  linkedin?: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  memberName?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Amala Allson",
    languages: ["C", "Python", "Java"],
    projects: [
      {
        id: 1,
        name: "Chat App",
        description: "A real-time messaging application with user authentication and group chat functionality.",
        technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
        githubUrl: "https://github.com/amala/chat-app",
        demoUrl: "https://chat-app-demo.com"
      },
      {
        id: 2,
        name: "Educational App",
        description: "An interactive learning platform with quizzes, progress tracking, and personalized content.",
        technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
        githubUrl: "https://github.com/amala/educational-app",
        demoUrl: "https://edu-app-demo.com"
      }
    ],
    email: "amala.allson@team.com",
    github: "https://github.com/amala",
    linkedin: "https://linkedin.com/in/amala-allson"
  },
  {
    id: 2,
    name: "Anandh",
    languages: ["C", "Python"],
    projects: [
      {
        id: 3,
        name: "BMI Calculator",
        description: "A comprehensive BMI calculator with health recommendations and progress tracking.",
        technologies: ["Python", "Tkinter", "SQLite", "Matplotlib"],
        githubUrl: "https://github.com/anandh/bmi-calculator",
        demoUrl: "https://bmi-calc-demo.com"
      },
      {
        id: 4,
        name: "Jump Rope Jump Counter",
        description: "An IoT-based jump rope counter using sensors and mobile app integration.",
        technologies: ["Arduino", "Python", "React Native", "Bluetooth"],
        githubUrl: "https://github.com/anandh/jump-counter",
        demoUrl: "https://jump-counter-demo.com"
      }
    ],
    email: "anandh@team.com",
    github: "https://github.com/anandh",
    linkedin: "https://linkedin.com/in/anandh"
  },
  {
    id: 3,
    name: "Akshaya K",
    languages: ["C", "Python"],
    projects: [
      {
        id: 5,
        name: "E-commerce Website",
        description: "A full-featured e-commerce platform with payment integration and admin dashboard.",
        technologies: ["React", "Node.js", "Stripe", "PostgreSQL"],
        githubUrl: "https://github.com/akshaya-k/ecommerce",
        demoUrl: "https://ecommerce-demo.com"
      }
    ],
    email: "akshaya.k@team.com",
    github: "https://github.com/akshaya-k",
    linkedin: "https://linkedin.com/in/akshaya-k"
  },
  {
    id: 4,
    name: "Akshaya M",
    languages: ["C", "Python"],
    projects: [
      {
        id: 6,
        name: "E-commerce Website",
        description: "A modern e-commerce solution with advanced search, filtering, and recommendation system.",
        technologies: ["Vue.js", "Django", "Redis", "Elasticsearch"],
        githubUrl: "https://github.com/akshaya-m/ecommerce",
        demoUrl: "https://ecommerce-v2-demo.com"
      }
    ],
    email: "akshaya.m@team.com",
    github: "https://github.com/akshaya-m",
    linkedin: "https://linkedin.com/in/akshaya-m"
  }
];

export const getAllProjects = (): Project[] => {
  return teamMembers.flatMap(member => 
    member.projects.map(project => ({
      ...project,
      memberName: member.name
    }))
  );
}; 