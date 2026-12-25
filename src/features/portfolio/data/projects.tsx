import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "devcraft",
    title: "DevCraft",
    period: { start: "2025" },
    link: "https://devcraft.fennark.xyz",
    skills: ["Product Building", "Next.js", "React", "Firebase", "AI Workflows", "Automation"],
    description: `An internship and early-career platform built to help students discover practical opportunities, complete structured tasks, and build experience. Independently developed and maintained.`,
    isExpanded: true,
  },
  {
    id: "sourceyard",
    title: "SourceYard",
    period: { start: "2026" },
    link: "https://sourceyard.fennark.xyz",
    skills: ["Marketplace", "Next.js", "React", "Firebase", "Authentication", "Payments"],
    description: `A digital marketplace concept connecting buyers and creators around digital projects and assets. Focused on product experience, secure access, and direct creator transactions.`,
  },
  {
    id: "emotion-detection",
    title: "Emotion Detection",
    period: { start: "2025" },
    link: "https://github.com/rutujdhodapkar/emotion-detection-410m-parameters",
    skills: ["Deep Learning", "NLP", "ANN", "Python", "Model Training"],
    description: "An experimental text emotion-classification project exploring neural-network approaches to natural-language understanding.",
  },
  {
    id: "diabetes-prediction",
    title: "Diabetes Prediction",
    period: { start: "2025" },
    link: "https://github.com/rutujdhodapkar/Diabetes-prediction",
    skills: ["Python", "PyTorch", "Machine Learning", "Classification"],
    description: "A machine-learning prediction experiment using a structured health dataset.",
  },
  {
    id: "object-detection",
    title: "Object Detection",
    period: { start: "2025" },
    link: "https://github.com/rutujdhodapkar",
    skills: ["Computer Vision", "Python", "OpenCV", "Deep Learning"],
    description: "Computer-vision experiments focused on visual recognition and object detection.",
  },
  {
    id: "image-hosting",
    title: "Image Hosting",
    period: { start: "2025" },
    link: "https://fennark.xyz",
    skills: ["Cloud Storage", "Web Development", "APIs"],
    description: "A cloud image-hosting and media-delivery project within the Fennark ecosystem.",
  },
]
