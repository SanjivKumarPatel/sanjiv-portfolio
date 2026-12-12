// src/data/projects.js
// Replace the placeholder links with your real URLs.
// Each image must exist in src/assets/projects/.
import tasknovaImg from "../assets/projects/tasknova.png";
import connectifyImg from "../assets/projects/connectify.png";
import studymapImg from "../assets/projects/studymap-ai.png";

export const projects = [
  {
    id: "tasknova",
    title: "TaskNova",
    subtitle: "AI-Powered Work Management & Team Collaboration Platform",
    description:
      "A full-stack work management platform with 25+ REST API endpoints, role-based access for Admin and Member users, and real-time updates. Groq AI generates subtasks automatically.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Groq AI", "Socket.io", "JWT"],
    live: "https://your-tasknova-demo.vercel.app",
    github: "https://github.com/SanjivKumarPatel/tasknova",
    image: tasknovaImg,
  },
  {
    id: "connectify",
    title: "Connectify",
    subtitle: "AI-Powered MERN Social Media Platform",
    description:
      "A social media platform with 10+ REST API endpoints for posts, likes, and comments. It uses JWT authentication and ownership-based authorization, and Groq AI helps rewrite posts.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Groq AI", "JWT"],
    live: "https://your-connectify-demo.vercel.app",
    github: "https://github.com/SanjivKumarPatel/connectify",
    image: connectifyImg,
  },
  {
    id: "studymap-ai",
    title: "StudyMap AI",
    subtitle: "AI-Powered Learning & Study Planning Assistant",
    description:
      "A study planning assistant that uses Groq AI to generate structured study plans and the YouTube Data API v3 to find relevant learning resources through REST API calls.",
    tech: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Groq AI", "YouTube Data API v3", "Axios"],
    live: "https://your-studymap-demo.vercel.app",
    github: "https://github.com/SanjivKumarPatel/studymap-ai",
    image: studymapImg,
  },
];
