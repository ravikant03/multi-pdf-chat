import { retrieveDocuments }
  from "./services/retrieval.js";

const results =
  await retrieveDocuments(
    "What is machine learning?"
  );

console.log(results);