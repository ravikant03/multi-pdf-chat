import { PDFParse } from "pdf-parse";

export const extractPdfText = async (filepath) => {
  const parser = new PDFParse({ url: filepath });

  const result = await parser.getText();

  return {
    text: result.text || "",
    pages: result.total || 0,
  };
};
