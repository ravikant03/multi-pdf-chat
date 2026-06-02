import { vectorStore }
  from "./vectorStore.js";

export const retrieveDocuments =
  async (
    query,
    limit = 5
  ) => {

    if (!vectorStore) {
      throw new Error(
        "No PDFs uploaded yet"
      );
    }

    const docs =
      await vectorStore
        .similaritySearch(
          query,
          limit
        );

    return docs;
};
