import { retrieveDocuments } from "../services/retrieval.js";
import { groq } from "./groq.js";

export const askQuestion = async (question) => {
  const docs = await retrieveDocuments(question);

  const context = docs
    .map((doc) => {
      const source = doc.metadata?.source || "Unknown source";
      const page = doc.metadata?.page ? `, Page: ${doc.metadata.page}` : "";

      return `Source: ${source}${page}\nText: ${doc.pageContent}`;
    })
    .join("\n\n");

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content:
          "Answer only from the provided context. Use the source names to separate information from different PDFs. If the user asks what the PDFs are about, summarize each PDF source separately. If the answer is not present, say you don't know.",
      },
      {
        role: "user",
        content: `Context:\n${context}\n\nQuestion:\n${question}`,
      },
    ],
  });

  return {
    answer: response.choices[0].message.content,
    sources: [...new Set(docs.map((doc) => doc.metadata?.source).filter(Boolean))],
  };
};
