import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export const splitText = async (text, filename, pages) => {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 75,
  });

  const docs = await splitter.createDocuments([text], [{ source: filename, page: 1 }]);

  return docs;
};
