export type IMAGE = {
  url: string;
  alt: string;
};

export type PROJECT = {
  id: number | string;
  title: string;
  description: string;
  liveLink: string;
  githubLink: string;
  coverImage: IMAGE;
};

export const projects: PROJECT[] = [
  {
    id: 0,
    title: "AI Technical Interview Agent",
    description:
      "An AI-powered interview system that generates role-specific technical questions and evaluates candidate responses using Google Gemini LLM.",
    liveLink: "/",
    githubLink: "https://github.com/Saranya-2910",
    coverImage: {
      url: "/ai-interview-agent.png",
      alt: "ai-interview-agent-cover",
    },
  },
  {
    id: 1,
    title: "Expense Tracker",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit, dignissimos quibusdam soluta sapiente pariatur distinctio eveniet aliquid. Ab facere quidem nobis?",
    liveLink: "/",
    githubLink: "https://github.com/Saranya-2910",
    coverImage: {
      url: "/ai-interview-agent.png",
      alt: "ai-interview-agent-cover",
    },
  },
  {
    id: 2,
    title: "File Organizer Script",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint iure cumque asperiores nesciunt, aliquid aliquam eos quam dolorum non quae beatae voluptatem nobis blanditiis ab fugiat at architecto quod quasi.",
    liveLink: "/",
    githubLink: "https://github.com/Saranya-2910",
    coverImage: {
      url: "/ai-interview-agent.png",
      alt: "ai-interview-agent-cover",
    },
  },
];
