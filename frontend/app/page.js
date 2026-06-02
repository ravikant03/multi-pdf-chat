"use client";

import { useMemo, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [messages, setMessages] = useState([]);
  const [uploadError, setUploadError] = useState("");

  const formatAnswer = (data) => {
    if (typeof data === "string") {
      return { text: data, sources: [] };
    }

    return {
      text: data?.answer || "No answer returned",
      sources: Array.isArray(data?.sources) ? data.sources : [],
    };
  };

  const uploadSchema = useMemo(
    () =>
      Yup.object({
        pdfs: Yup.mixed().test(
          "has-files",
          "Please select at least one PDF",
          (value) => value && value.length > 0
        ),
      }),
    []
  );

  const chatSchema = useMemo(
    () =>
      Yup.object({
        question: Yup.string()
          .trim()
          .min(3, "Question is too short")
          .required("Please type a question"),
      }),
    []
  );

  const uploadForm = useFormik({
    initialValues: {
      pdfs: null,
    },
    validationSchema: uploadSchema,
    onSubmit: async (values, helpers) => {
      setUploadError("");

      try {
        const formData = new FormData();

        Array.from(values.pdfs).forEach((file) => {
          formData.append("pdf", file);
        });

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Upload failed");
        }

        setUploadedFiles(Array.from(values.pdfs).map((file) => file.name));
        helpers.resetForm();
      } catch (error) {
        setUploadError(error.message);
      }
    },
  });

  const chatForm = useFormik({
    initialValues: {
      question: "",
    },
    validationSchema: chatSchema,
    onSubmit: async (values, helpers) => {
      const question = values.question.trim();

      setMessages((current) => [
        ...current,
        { role: "user", text: question },
      ]);

      helpers.resetForm();

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Could not get answer");
        }

        const answer = formatAnswer(result.data);

        setMessages((current) => [
          ...current,
          { role: "ai", text: answer.text, sources: answer.sources },
        ]);
      } catch (error) {
        setMessages((current) => [
          ...current,
          { role: "ai", text: error.message },
        ]);
      }
    },
  });

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">PDF Chat</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Upload PDFs, then ask questions from their content.
          </p>

          <form onSubmit={uploadForm.handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="pdfs"
                className="block text-sm font-medium text-slate-800"
              >
                Select PDFs
              </label>
              <input
                id="pdfs"
                name="pdfs"
                type="file"
                accept="application/pdf"
                multiple
                onChange={(event) => {
                  uploadForm.setFieldValue("pdfs", event.currentTarget.files);
                }}
                className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
              />
              {uploadForm.errors.pdfs && uploadForm.submitCount > 0 ? (
                <p className="mt-2 text-sm text-red-600">
                  {uploadForm.errors.pdfs}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={uploadForm.isSubmitting}
              className="w-full rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {uploadForm.isSubmitting ? "Uploading..." : "Upload PDFs"}
            </button>

            {uploadError ? (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {uploadError}
              </p>
            ) : null}
          </form>

          <div className="mt-6">
            <h2 className="text-sm font-semibold text-slate-900">
              Uploaded files
            </h2>

            {uploadedFiles.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {uploadedFiles.map((file) => (
                  <li
                    key={file}
                    className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700"
                  >
                    {file}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                No PDFs uploaded yet.
              </p>
            )}
          </div>
        </section>

        <section className="flex min-h-[620px] flex-col rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-slate-900">Chat</h2>
            <p className="mt-1 text-sm text-slate-500">
              Ask a question after uploading your PDFs.
            </p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center text-sm text-slate-500">
                Your conversation will appear here.
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    <p>{message.text}</p>

                    {message.sources?.length ? (
                      <div className="mt-3 border-t border-slate-300 pt-3 text-xs">
                        <p className="font-semibold">Sources</p>
                        <ul className="mt-2 space-y-1">
                          {message.sources.map((source, sourceIndex) => (
                            <li key={`${source}-${sourceIndex}`}>
                              {typeof source === "string"
                                ? source
                                : source?.source || source?.text || "Source"}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))
            )}

            {chatForm.isSubmitting ? (
              <div className="flex justify-start">
                <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
                  Thinking...
                </div>
              </div>
            ) : null}
          </div>

          <form
            onSubmit={chatForm.handleSubmit}
            className="border-t border-slate-200 p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="question"
                name="question"
                type="text"
                value={chatForm.values.question}
                onBlur={chatForm.handleBlur}
                onChange={chatForm.handleChange}
                placeholder="Ask something about your PDFs"
                className="min-h-11 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
              />
              <button
                type="submit"
                disabled={chatForm.isSubmitting}
                className="min-h-11 rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {chatForm.isSubmitting ? "Sending..." : "Ask"}
              </button>
            </div>

            {chatForm.touched.question && chatForm.errors.question ? (
              <p className="mt-2 text-sm text-red-600">
                {chatForm.errors.question}
              </p>
            ) : null}
          </form>
        </section>
      </div>
    </main>
  );
}
