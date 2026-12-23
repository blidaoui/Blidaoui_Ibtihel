// Language-independent data: links, technologies and project metadata.

// One CV per site language. The download buttons pick the file that matches
// the language currently selected on the site. (Names are case-sensitive on Vercel.)
export const CV_FILES = {
  en: "/CV_Ibtihel_Blidaoui_EN.pdf",
  fr: "/CV_Ibtihel_Blidaoui_FR.pdf",
  ar: "/CV_Ibtihel_Blidaoui_AR.pdf",
};

export const links = {
  email: "blidaouiibtihel22@gmail.com",
  linkedin: "https://linkedin.com/in/ibtihel-blidaoui",
  github: "https://github.com/blidaoui",
  phone: "+216 99 985 908",
  phoneHref: "tel:+21699985908",
};

// Order = display order. `featured` renders full width.
export const projectsMeta = [
  {
    key: "haor",
    featured: true,
    tags: ["Python", "FastAPI", "PostgreSQL", "PyQt6", "MediaPipe", "Vosk"],
    repoUrl: "https://github.com/blidaoui/HandAssistant",
  },
  {
    key: "medicare",
    tags: ["Spring Boot", "Spring Security", "JPA", "MySQL"],
    repoUrl: "https://github.com/blidaoui/medicare",
  },
  {
    key: "recruit",
    tags: ["React", "Node.js/Express", "PostgreSQL", "Google OAuth"],
    repoUrl: "https://github.com/blidaoui/recrutement",
  },
  {
    key: "smartstock",
    tags: ["Java", "Spring AI", "MCP", "Gemini"],
    repoUrl: "https://github.com/blidaoui/smartStock_MCP",
  },
  {
    key: "video",
    tags: ["SigLIP2", "ChromaDB", "Whisper", "Streamlit"],
    repoUrl: "https://github.com/blidaoui/video-search-rag",
  },
  {
    key: "aures",
    tags: ["Next.js", "NestJS", "PostgreSQL"],
    repoUrl: "https://github.com/blidaoui/restaurant",
  },
  {
    key: "rag",
    tags: ["n8n", "RAG", "Supabase", "Gemini embeddings"],
    // Add a repoUrl here once the workflow is published
  },
];

export const heroLayers = [
  { key: "interface", tech: "React, Next.js, Tailwind CSS" },
  { key: "api", tech: "NestJS, Node.js, Flask, Spring" },
  { key: "ai", tech: "LLM, RAG, n8n, computer vision", highlight: true },
  { key: "data", tech: "PostgreSQL, MongoDB, Docker" },
];
