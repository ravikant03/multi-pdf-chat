import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { embeddings } from "./embeddings.js";

export let vectorStore = null;

export const storeChunks = async (
  documents
) => {
  if (!documents?.length) {
    throw new Error(
      "No text chunks were created from the uploaded PDFs"
    );
  }

  vectorStore =
    await MemoryVectorStore.fromDocuments(
      documents,
      embeddings
    );

  console.log(
    `Stored ${documents.length} PDF chunks in memory vector store`
  );

  return vectorStore;
};
