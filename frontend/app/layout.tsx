import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "ForgeMind AI Platform",
  description: "Production-grade Multi-Agent Software Engineering Control Desk",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0c10] text-[#c5c6c7] antialiased">
        {children}
      </body>
    </html>
  );
}
