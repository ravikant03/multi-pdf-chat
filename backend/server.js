import express from "express";
import dotenv from "dotenv";
import pdfRouter from "./routes/pdfUpload.route.js";
import questionRouter from "./routes/question.route.js";

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 8080;

app.use("/api/v1", pdfRouter);
app.use("/api/v1", questionRouter);


app.listen(port, () => {
  console.log(`Server is listening at port ${port}`);
});
