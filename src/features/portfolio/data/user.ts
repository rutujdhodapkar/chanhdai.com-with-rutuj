import type { TechStack } from "../types/tech-stack"

function Glyph({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" opacity=".12" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">
        {label}
      </text>
    </svg>
  )
}

const item = (
  key: string,
  title: string,
  href: string,
  mark: string,
  categories: string[]
): TechStack => ({
  key,
  title,
  href,
  icon: <Glyph label={mark} />,
  categories,
})

export const TECH_STACK: TechStack[] = [
  item("python", "Python", "https://www.python.org", "Py", ["Languages"]),
  item("typescript", "TypeScript", "https://www.typescriptlang.org", "TS", ["Languages"]),
  item("javascript", "JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "JS", ["Languages"]),
  item("java", "Java", "https://www.java.com", "Ja", ["Languages"]),
  item("r", "R", "https://www.r-project.org", "R", ["Languages"]),
  item("sql", "SQL", "https://www.postgresql.org", "SQL", ["Languages"]),
  item("cpp", "C++", "https://isocpp.org", "C++", ["Languages"]),

  item("react", "React", "https://react.dev", "Re", ["Frontend"]),
  item("nextjs", "Next.js", "https://nextjs.org", "N", ["Frontend"]),
  item("tailwind", "Tailwind CSS", "https://tailwindcss.com", "Tw", ["Frontend"]),
  item("shadcn", "shadcn/ui", "https://ui.shadcn.com", "sh", ["Frontend"]),
  item("radix", "Radix UI", "https://www.radix-ui.com", "Rx", ["Frontend"]),
  item("baseui", "Base UI", "https://base-ui.com", "B", ["Frontend"]),
  item("motion", "Motion", "https://motion.dev", "Mo", ["Frontend"]),

  item("nodejs", "Node.js", "https://nodejs.org", "Nj", ["Backend & Data"]),
  item("bun", "Bun", "https://bun.sh", "Bu", ["Backend & Data"]),
  item("postgresql", "PostgreSQL", "https://www.postgresql.org", "Pg", ["Backend & Data"]),
  item("mongodb", "MongoDB", "https://www.mongodb.com", "Mg", ["Backend & Data"]),
  item("firebase", "Firebase", "https://firebase.google.com", "Fb", ["Backend & Data"]),
  item("redis", "Redis", "https://redis.io", "Re", ["Backend & Data"]),
  item("nginx", "nginx", "https://nginx.org", "Nx", ["Backend & Data"]),

  item("pytorch", "PyTorch", "https://pytorch.org", "Pt", ["AI / ML"]),
  item("tensorflow", "TensorFlow", "https://www.tensorflow.org", "Tf", ["AI / ML"]),
  item("sklearn", "scikit-learn", "https://scikit-learn.org", "Sk", ["AI / ML"]),
  item("opencv", "OpenCV", "https://opencv.org", "Cv", ["AI / ML"]),
  item("huggingface", "Hugging Face", "https://huggingface.co", "Hf", ["AI / ML"]),
  item("llms", "LLMs", "https://platform.openai.com/docs", "LLM", ["AI / ML"]),
  item("computer-vision", "Computer Vision", "https://opencv.org", "CV", ["AI / ML"]),

  item("git", "Git", "https://git-scm.com", "Git", ["Tools & Infrastructure"]),
  item("github", "GitHub", "https://github.com", "GH", ["Tools & Infrastructure"]),
  item("docker", "Docker", "https://www.docker.com", "Dk", ["Tools & Infrastructure"]),
  item("vercel", "Vercel", "https://vercel.com", "Vc", ["Tools & Infrastructure"]),
  item("cloudflare", "Cloudflare", "https://www.cloudflare.com", "Cf", ["Tools & Infrastructure"]),
  item("jupyter", "Jupyter", "https://jupyter.org", "Jp", ["Tools & Infrastructure"]),
  item("linux", "Linux", "https://www.kernel.org", "Lx", ["Tools & Infrastructure"]),

  item("claude", "Claude", "https://claude.ai", "Cl", ["AI Tools"]),
  item("cursor", "Cursor", "https://cursor.com", "Cu", ["AI Tools"]),
  item("gemini", "Gemini", "https://gemini.google.com", "Ge", ["AI Tools"]),
  item("chatgpt", "ChatGPT", "https://chatgpt.com", "GPT", ["AI Tools"]),
  item("openrouter", "OpenRouter", "https://openrouter.ai", "Or", ["AI Tools"]),
  item("groq", "Groq", "https://groq.com", "Gq", ["AI Tools"]),

  item("figma", "Figma", "https://www.figma.com", "Fg", ["Analytics & Design"]),
  item("photoshop", "Photoshop", "https://www.adobe.com/products/photoshop.html", "Ps", ["Analytics & Design"]),
  item("bigquery", "BigQuery", "https://cloud.google.com/bigquery", "BQ", ["Analytics & Design"]),
  item("powerbi", "Power BI", "https://powerbi.microsoft.com", "BI", ["Analytics & Design"]),
  item("openpanel", "OpenPanel", "https://openpanel.dev", "OP", ["Analytics & Design"]),
]
