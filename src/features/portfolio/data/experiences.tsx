import {
  BulbIcon,
  CodeXmlIcon,
  ComputerIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "devcraft",
    companyName: "DevCraft by Fennark",
    companyWebsite: "https://devcraft.fennark.xyz",
    location: "Pune, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Founder & Product Builder",
        employmentPeriod: { start: "2025" },
        employmentType: "Independent Project",
        icon: <HugeiconsIcon icon={BulbIcon} strokeWidth={1.75} />,
        description: `- Built and maintain an internship platform for students and early-career developers.
- Developed product flows, task experiences, authentication, and backend integrations.
- Designed automation workflows to support platform operations and task verification.
- Iterated on the product based on user activity and feedback.`,
        skills: ["Product Development", "React", "Next.js", "Firebase", "Automation", "AI Workflows"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "sourceyard",
    companyName: "SourceYard",
    companyWebsite: "https://sourceyard.fennark.xyz",
    location: "Pune, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Founder & Developer",
        employmentPeriod: { start: "2026" },
        employmentType: "Independent Project",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Building a digital marketplace for project and digital-asset listings.
- Implementing account-aware buying flows, creator listings, and marketplace interactions.
- Working across frontend, backend integrations, and product design.`,
        skills: ["Next.js", "React", "Firebase", "Authentication", "Marketplace Development"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "independent-ai-ml",
    companyName: "Independent AI / ML Projects",
    location: "Pune, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "AI / ML Developer",
        employmentPeriod: { start: "2024" },
        employmentType: "Independent Projects",
        icon: <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.75} />,
        description: `- Explore neural networks, natural-language processing, and computer vision through hands-on projects.
- Build and evaluate machine-learning experiments using Python and deep-learning frameworks.
- Study model behavior, data workflows, and practical deployment patterns.`,
        skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "NLP", "Computer Vision"],
      },
    ],
  },
]
