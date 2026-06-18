"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [messages, setMessages] = useState([]);
  const [uploadError, setUploadError] = useState("");

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="border rounded-lg p-4 sm:p-5">
          <h1 className="text-2xl font-bold">PDF Chat</h1>
          <p className="text-gray-600 mt-2">
            Upload PDFs and ask questions from them.
          </p>

          <Formik
            initialValues={{ pdfs: null }}
            validationSchema={Yup.object({
              pdfs: Yup.mixed().required("Please select PDF files"),
            })}
            onSubmit={async (values, { resetForm }) => {
              try {
                setUploadError("");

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
                  throw new Error(result.message);
                }

                setUploadedFiles(
                  Array.from(values.pdfs).map((file) => file.name),
                );

                resetForm();
              } catch (error) {
                setUploadError(error.message);
              }
            }}
          >
            {({ setFieldValue, isSubmitting }) => (
              <Form className="mt-5 space-y-4">
                <input
                  type="file"
                  accept=".pdf"
                  multiple
                  onChange={(e) => setFieldValue("pdfs", e.target.files)}
                  className="w-full border p-2 rounded"
                />

                <ErrorMessage
                  name="pdfs"
                  component="p"
                  className="text-red-500 text-sm"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black
text-white
px-4
py-2
rounded
hover:bg-gray-800
transition"
                >
                  {isSubmitting ? "Uploading..." : "Upload PDFs"}
                </button>

                {uploadError && <p className="text-red-500">{uploadError}</p>}
              </Form>
            )}
          </Formik>

          <div className="mt-6 max-h-48 overflow-y-auto">
            <h2 className="font-semibold">Uploaded Files</h2>

            {uploadedFiles.length ? (
              <ul className="mt-3 space-y-2">
                {uploadedFiles.map((file) => (
                  <li key={file} className="border p-2 rounded truncate">
                    {file}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 mt-2">No PDFs uploaded yet</p>
            )}
          </div>
        </div>

        {/* Chat Section */}
        <div className="border rounded-lg flex flex-col h-[70vh] min-h-[500px]">
          <div className="p-4 border-b">
            <h2 className="text-xl font-bold">Chat</h2>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center text-gray-500">
                Upload PDFs and start chatting with your documents.
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`mb-3 ${
                    msg.role === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block p-3 rounded ${
                      msg.role === "user"
                        ? "bg-black text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    <p className="break-words">{msg.text}</p>

                    {msg.sources?.length > 0 && (
                      <div className="mt-2 text-xs">
                        <strong>Sources:</strong>
                        <ul>
                          {msg.sources.map((source, i) => (
                            <li key={i}>
                              {typeof source === "string"
                                ? source
                                : source.source}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t p-4">
            <Formik
              initialValues={{ question: "" }}
              validationSchema={Yup.object({
                question: Yup.string()
                  .min(3, "Question too short")
                  .required("Question is required"),
              })}
              onSubmit={async (values, { resetForm }) => {
                const question = values.question;

                setMessages((prev) => [
                  ...prev,
                  {
                    role: "user",
                    text: question,
                  },
                ]);

                resetForm();

                try {
                  const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      question,
                    }),
                  });

                  const result = await response.json();

                  setMessages((prev) => [
                    ...prev,
                    {
                      role: "ai",
                      text: result?.data?.answer || "No answer found",
                      sources: result?.data?.sources || [],
                    },
                  ]);
                } catch (error) {
                  setMessages((prev) => [
                    ...prev,
                    {
                      role: "ai",
                      text: error.message,
                    },
                  ]);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Field
                      name="question"
                      placeholder="Ask a question..."
                      className="flex-1 border p-2 rounded"
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-black
text-white
px-4
py-2
rounded
hover:bg-gray-800
transition"
                    >
                      Ask
                    </button>
                  </div>

                  <ErrorMessage
                    name="question"
                    component="p"
                    className="text-red-500 text-sm mt-2"
                  />
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </main>
  );
}
