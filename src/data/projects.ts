import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "incident-resolution-assistant",
    title: "Incident Resolution Assistant",
    description:
      "Architected a Python-based microservices platform integrating with ITSM systems to assist SREs. Scaled from a 20-user POC to a 200+ SRE beta, processing live incident streams. Cut time-to-find a similar prior incident from 15–20 min to ~5 min (~70%).",
    technologies: ["Python", "Microservices", "Kubernetes", "Helm"],
    impact: "20-user POC → 200+ SRE beta · triage ~70% faster",
    summary:
      "An assistant that helps site reliability engineers find earlier incidents similar to the one they are working on. Python microservices connect to IT service management systems and process live incident streams, and a retrieval engine looks up the similar incidents. It grew from a 20-user proof of concept to a beta with more than 200 engineers. The time to find a similar earlier incident fell from 15–20 minutes to about 5.",
    category: "GenAI / Microservices",
    pinned: true,
  },
  {
    slug: "real-time-log-analysis-pipeline",
    title: "Real-Time Log Analysis Pipeline",
    description:
      "Engineered an event-driven pipeline for real-time log fetching, achieving high-accuracy automated root cause identification across live incident streams.",
    technologies: ["Apache Kafka", "Elasticsearch", "Python"],
    impact: "Automated root-cause surfacing on live incident streams",
    summary:
      "An event-driven pipeline built on Apache Kafka and Elasticsearch that fetches logs in real time and helps identify root causes across live incident streams. Incidents come in from ServiceNow and go through summarization, generation of resolution steps and a search for related incidents. Region, time and identifiers are masked, so matching works on what happened in an incident and confidential details stay hidden.",
    category: "Performance Optimization",
    pinned: true,
  },
  {
    slug: "hybrid-retrieval-system",
    title: "Hybrid Retrieval System",
    description:
      "Designed a hybrid retrieval system to overcome data ambiguity, orchestrating full-stack deployment on Kubernetes using custom Helm charts.",
    technologies: ["FAISS", "Elasticsearch", "Kubernetes", "Helm"],
    impact: "Retrieval recall roughly doubled: ~30% → ~80%",
    summary:
      "Cosine similarity search was failing on incident records that were nearly identical to each other. This system replaced it with hybrid retrieval, which combines semantic search with structured filtering and masks identifiers before matching. Recall rose from about 30% to about 80%. It uses FAISS and Elasticsearch and was deployed full-stack on Kubernetes with custom Helm charts.",
    category: "Advanced Retrieval",
  },
  {
    slug: "cloud-native-anomaly-detection",
    title: "Cloud-Native Anomaly Detection",
    description:
      "Built and deployed an automated anomaly detection system utilizing Airflow pipelines to process data-center-scale datasets on a Kubernetes cluster.",
    technologies: ["Apache Airflow", "Kubernetes", "Python"],
    impact: "Data-center-scale dataset processing",
    summary:
      "An automated anomaly detection system for data-center-scale datasets. Apache Airflow pipelines process the data, and the system is deployed on a Kubernetes cluster.",
    category: "MLOps",
  },
  {
    slug: "rag-chatbot-with-live-internet-access",
    title: "Convogene — Live RAG Product",
    description:
      "Built and shipped a live, public RAG chatbot (convogene.ai) that answers detailed product questions from a hardware vendor's public documentation. Scheduled scraping via LangGraph/LangChain plus two-layer guardrails — data filtering to exclude embargoed material, and prompt guardrails — drove hallucinations from frequent to near-zero. Deployed on Microsoft Azure.",
    technologies: ["LangChain", "RAG", "Microsoft Azure", "Python"],
    impact: "Live in production — hallucinations frequent → near-zero",
    summary:
      "convogene.ai is a live, public chatbot that answers detailed product questions from a hardware vendor's public documentation. Scheduled scraping, built with LangGraph and LangChain, collects the source material. There are two layers of guardrails: one filters embargoed material out of the data, and the other works at the prompt. With both in place, hallucinations went from frequent to near-zero. It is deployed on Microsoft Azure.",
    category: "RAG Architecture",
    demoUrl: "https://convogene.ai",
    pinned: true,
  },
  {
    slug: "multimodal-ai-generation",
    title: "Multimodal AI Generation",
    description:
      "Owned the end-to-end lifecycle for a generative AI solution, successfully fine-tuning an instruct-pix2pix model and managing the final application rollout.",
    technologies: ["PyTorch", "instruct-pix2pix", "Fine-Tuning"],
    impact: "Successful fine-tune & production rollout",
    summary:
      "A generative AI solution built around a fine-tuned instruct-pix2pix model. The work covered the full lifecycle, from fine-tuning the model to managing the rollout of the final application.",
    category: "Multimodal AI",
  },
];

export function findProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
