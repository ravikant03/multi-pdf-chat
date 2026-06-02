import express from "express";
import upload from "../middlewares/upload.middleware.js";
import { pdfUpload } from "../controllers/pdfUpload.controller.js";

const router = express.Router();

router.post(
  "/upload",
  upload.array("pdf", 3),
  pdfUpload
);

export default router;
