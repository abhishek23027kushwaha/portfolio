import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
  redux: {
    title: "Redux Toolkit",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Rdx</span>,
  },
  razorpay: {
    title: "Razorpay",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Rzp</span>,
  },
  leaflet: {
    title: "Leaflet Maps",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Map</span>,
  },
  webrtc: {
    title: "WebRTC",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">RTC</span>,
  },
  nestjs: {
    title: "NestJS",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Nest</span>,
  },
  langgraph: {
    title: "LangGraph",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">LG</span>,
  },
  pgvector: {
    title: "pgvector",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Vec</span>,
  },
  gemini: {
    title: "Gemini API",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Gem</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  cardImages?: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "food-delivery",
    category: "Full-Stack · Real-Time GPS",
    title: "Food Delivery & Live Tracking Platform",
    src: "/assets/projects-screenshots/food-delivery/landing.jpg",
    screenshots: ["landing.jpg", "items.jpg", "checkout.png"],
    cardImages: [
      `${BASE_PATH}/food-delivery/landing.jpg`,
      `${BASE_PATH}/food-delivery/items.jpg`,
      `${BASE_PATH}/food-delivery/checkout.png`,
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.redux,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.leaflet,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
        PROJECT_SKILLS.sockerio,
        PROJECT_SKILLS.razorpay,
      ],
    },
    live: "#",
    github: "https://github.com/abhishek23027kushwaha?tab=repositories",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Multi-role food delivery with live GPS tracking &amp; geospatial search
          </TypographyP>
          <TypographyP className="font-mono ">
            A full-stack food delivery platform supporting three dedicated user
            roles: Customer, Restaurant Owner, and Delivery Partner. Built with
            real-time order updates, live GPS tracking via Socket.io and Leaflet,
            and MongoDB 2dsphere indexing for geospatial proximity queries.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2">
            <li>3-role architecture: Customer, Restaurant Owner, and Delivery Partner workflows.</li>
            <li>Live GPS delivery tracking using Socket.io and Leaflet Maps.</li>
            <li>MongoDB 2dsphere geospatial indexing for nearby restaurant &amp; rider matching.</li>
            <li>Razorpay payment verification and Cloudinary media management.</li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/food-delivery/landing.jpg`,
              `${BASE_PATH}/food-delivery/items.jpg`,
              `${BASE_PATH}/food-delivery/checkout.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "verirag",
    category: "Agentic RAG · Multi-Tenant",
    title: "VeriRAG – Multi-Tenant Agentic RAG Platform",
    src: "/assets/projects-screenshots/verirag/workspace.jpg",
    screenshots: ["workspace.jpg", "vector-search.jpg", "ingest.jpg"],
    cardImages: [
      `${BASE_PATH}/verirag/workspace.jpg`,
      `${BASE_PATH}/verirag/vector-search.jpg`,
      `${BASE_PATH}/verirag/ingest.jpg`,
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.nestjs,
        PROJECT_SKILLS.langgraph,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.pgvector,
        PROJECT_SKILLS.gemini,
      ],
    },
    live: "#",
    github: "https://github.com/abhishek23027kushwaha?tab=repositories",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Multi-tenant agentic RAG pipeline with LangGraph, pgvector &amp; SSE streaming
          </TypographyP>
          <TypographyP className="font-mono ">
            VeriRAG is a multi-tenant agentic Retrieval-Augmented Generation
            platform built with Next.js, NestJS, TypeScript, LangGraph,
            PostgreSQL pgvector, and the Gemini API — delivering grounded,
            context-aware AI responses over private PDF documents.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2">
            <li>Intelligent RAG pipeline with LangGraph for document retrieval, relevance evaluation, and context-aware AI responses.</li>
            <li>Semantic PDF search using Gemini embeddings and PostgreSQL pgvector with HNSW indexing.</li>
            <li>Secure multi-user document access with JWT authentication and real-time AI response streaming using SSE.</li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/verirag/workspace.jpg`,
              `${BASE_PATH}/verirag/vector-search.jpg`,
              `${BASE_PATH}/verirag/ingest.jpg`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "postorbit",
    category: "AI Social Growth",
    title: "PostOrbit",
    src: "/assets/projects-screenshots/postorbit/landing.jpg",
    screenshots: [
      "landing.jpg",
      "calendar.jpg",
      "metrics.png",
      "scratchpad.jpg",
      "channels.jpg",
    ],
    cardImages: [
      `${BASE_PATH}/postorbit/landing.jpg`,
      `${BASE_PATH}/postorbit/calendar.jpg`,
      `${BASE_PATH}/postorbit/metrics.png`,
      `${BASE_PATH}/postorbit/scratchpad.jpg`,
      `${BASE_PATH}/postorbit/channels.jpg`,
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.aiSDK,
      ],
    },
    live: "https://ai-social-media-rouge.vercel.app/",
    github: "https://github.com/abhishek23027kushwaha/AI-Social-media-",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Streamline your social media &amp; get real results with an AI Growth Engine
          </TypographyP>
          <TypographyP className="font-mono ">
            PostOrbit is a multi-platform social media management and AI growth
            platform for planning, scheduling, and analyzing posts across
            Instagram, LinkedIn, X, YouTube, TikTok, and more — featuring a
            visual content calendar, content scratchpad, and OAuth 2.0 channel
            integrations.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2">
            <li>Unified content calendar for daily, weekly, and monthly post scheduling.</li>
            <li>Interactive content scratchpad to draft, tag, and organize post ideas with AI.</li>
            <li>Official OAuth 2.0 channel connections &amp; sandbox simulator for 9+ social networks.</li>
            <li>Cloud schedulers, engagement analytics, and AI generation quota management.</li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/postorbit/landing.jpg`,
              `${BASE_PATH}/postorbit/calendar.jpg`,
              `${BASE_PATH}/postorbit/metrics.png`,
              `${BASE_PATH}/postorbit/scratchpad.jpg`,
              `${BASE_PATH}/postorbit/channels.jpg`,
            ]}
          />
        </div>
      );
    },
  },
];
export default projects;
