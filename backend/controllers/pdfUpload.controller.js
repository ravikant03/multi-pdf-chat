import { extractPdfText } from "../services/pdfParser.js";
import { splitText } from "../services/textSplitter.js";
import { deleteFiles } from "../services/deleteFiles.js";
import { storeChunks } from "../services/vectorStore.js";
import { embeddings } from "../services/embeddings.js";
import { extractTextFromScannedPDF } from "../services/ocr.js";
import fs from "fs/promises";

export const pdfUpload = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Upload PDFs",
      });
    }

    let allChunks = [];

    for (const file of req.files) {
      let { text, pages } = await extractPdfText(file.path);

      if (text.trim().length < 100) {
        console.log(`No embedded text found in ${file.originalname}. Running OCR...`);
        text = await extractTextFromScannedPDF(file.path);
      }

      const chunks = await splitText(text, file.originalname, pages);
      console.log("Chunks created:", chunks.length);

      allChunks.push(...chunks);
    }

    console.log(allChunks);

    await storeChunks(allChunks);

    // cleanup uploaded files
    for (const file of req.files) {
      await deleteFiles(file.path);
    }

    return res.status(200).json({
      success: true,
      data: allChunks,
    });
  } catch (error) {
    for (const file of req.files || []) {
      await deleteFiles(file.path);
    }
    await fs.rm("./temp", {
      recursive: true,
      force: true,
    });
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
