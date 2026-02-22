import { aboutData } from "@/mcp/agents/about-data";

export async function answerAbout(question: string) {
  return {
    answer:
      aboutData.name +
      " - " +
      aboutData.title +
      ". " +
      aboutData.summary +
      " Hizmetler: " +
      aboutData.services.join(", ") +
      ".",
    source: "static",
    question,
  };
}
