import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";

export const embeddings = new HuggingFaceInferenceEmbeddings({
  apiKey: Process.env.HF_TOKEN,
  model: "sentence-transformers/all-MiniLM-L6-v2",
});
