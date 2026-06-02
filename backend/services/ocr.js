import pdfPoppler from "pdf-poppler";
import { GoogleGenAI } from "@google/genai";
import fs from "fs/promises";
import os from "os";
import path from "path";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function extractTextFromScannedPDF(pdfPath) {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "pdf-chat-ocr-"));

  try {
    console.log(`Processing scanned PDF: ${pdfPath}`);

    await pdfPoppler.convert(pdfPath, {
      format: "png",
      out_dir: tempDir,
      out_prefix: "page",
      page: null,
    });

    const files = (await fs.readdir(tempDir))
      .filter((file) => file.toLowerCase().endsWith(".png"))
      .sort((a, b) => {
        const pageA = Number(a.match(/\d+/)?.[0] || 0);
        const pageB = Number(b.match(/\d+/)?.[0] || 0);

        return pageA - pageB;
      });

    let fullText = "";

    for (const file of files) {
      console.log(`Gemini processing ${file}`);

      const imagePath = path.join(tempDir, file);

      const imageBuffer = await fs.readFile(imagePath);

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            inlineData: {
              mimeType: "image/png",
              data: imageBuffer.toString("base64"),
            },
          },
          {
            text: `
Extract all text from this document page.

Rules:
- Preserve headings
- Preserve bullet points
- Preserve tables as text
- Preserve paragraph structure
- Return only extracted text
            `,
          },
        ],
      });

      fullText += response.text + "\n\n";
    }

    return fullText.trim();
  } catch (error) {
    console.error("Gemini OCR Error:", error);
    throw error;
  } finally {
    await fs.rm(tempDir, {
      recursive: true,
      force: true,
    });
  }
}
