import "./globals.css";

export const metadata = {
  title: "PDF Chat",
  description: "Upload multiple PDFs and chat with them",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
