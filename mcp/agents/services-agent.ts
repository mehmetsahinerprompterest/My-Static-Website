import { aboutData } from "@/mcp/agents/about-data";

export async function answerServices(question: string) {
  return {
    answer:
      "Hizmetler: " +
      aboutData.services.join(", ") +
      ". Odak: " +
      aboutData.highlights.join(", ") +
      ".",
    source: "static",
    question,
  };
}
