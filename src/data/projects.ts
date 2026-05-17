import { Project } from "@/types";

/**
 * Curated projects mock data.
 * In production this will be replaced by an SSR fetch from Firebase Firestore.
 * Shape must match the `Project` interface exactly.
 */
export const CURATED_PROJECTS: Project[] = [
  {
    id: "proj-001",
    title: "NeuralVision — Real-Time Object Detection",
    description:
      "End-to-end ML pipeline using YOLOv8 and FastAPI, deployed on GCP with a Next.js dashboard for live inference results and model performance metrics.",
    category: "AI/ML",
    image_url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    tags: ["Python", "YOLOv8", "FastAPI", "GCP", "Next.js"],
    live_url: "https://neuralvision.demo",
    repo_url: "https://github.com/satrianugrohoputra/neuralvision",
    featured: true,
    created_at: "2024-09-15",
  },
  {
    id: "proj-002",
    title: "DataPulse — Streaming Analytics Dashboard",
    description:
      "Real-time analytics platform ingesting Kafka events, processing with Apache Spark, and visualising KPIs through an interactive React dashboard with D3 charts.",
    category: "Data Science",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Apache Kafka", "Spark", "React", "D3.js", "PostgreSQL"],
    live_url: "https://datapulse.demo",
    repo_url: "https://github.com/satrianugrohoputra/datapulse",
    featured: true,
    created_at: "2024-07-20",
  },
  {
    id: "proj-003",
    title: "SynthCommerce — AI-Powered E-Commerce",
    description:
      "Full-stack e-commerce platform with an LLM-driven product recommendation engine, Stripe payments, and a headless CMS backend built on Next.js App Router.",
    category: "Fullstack",
    image_url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    tags: ["Next.js", "TypeScript", "Stripe", "Firebase", "Tailwind CSS"],
    live_url: "https://synthcommerce.demo",
    repo_url: "https://github.com/satrianugrohoputra/synthcommerce",
    featured: true,
    created_at: "2024-05-10",
  },
  {
    id: "proj-004",
    title: "SentimentMap — Social Media NLP Analysis",
    description:
      "Automated Twitter/X sentiment pipeline using BERT fine-tuning, geo-mapping positive/negative trends on an interactive Leaflet map updated in near-real-time.",
    category: "AI/ML",
    image_url: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    tags: ["Python", "BERT", "HuggingFace", "Leaflet", "Redis"],
    repo_url: "https://github.com/satrianugrohoputra/sentimentmap",
    featured: false,
    created_at: "2024-03-05",
  },
  {
    id: "proj-005",
    title: "CrystalDB — Distributed Time-Series Store",
    description:
      "Custom time-series database optimised for IoT sensor data with a Rust core, gRPC API, and a Go query engine capable of handling 1M+ writes per second.",
    category: "Data Science",
    image_url: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80",
    tags: ["Rust", "Go", "gRPC", "IoT", "InfluxDB"],
    repo_url: "https://github.com/satrianugrohoputra/crystaldb",
    featured: false,
    created_at: "2024-01-18",
  },
  {
    id: "proj-006",
    title: "Orbita — Developer Collaboration Platform",
    description:
      "Real-time collaborative IDE in the browser using CRDTs for conflict-free code editing, WebRTC video calls, and AI code suggestions powered by the Gemini API.",
    category: "Fullstack",
    image_url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    tags: ["Next.js", "WebRTC", "CRDT", "Gemini API", "Socket.io"],
    live_url: "https://orbita.demo",
    repo_url: "https://github.com/satrianugrohoputra/orbita",
    featured: false,
    created_at: "2023-11-30",
  },
];
