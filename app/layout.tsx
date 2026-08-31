import type { Metadata } from "next";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import NotificationToast from "@/components/NotificationToast";

export const metadata: Metadata = {
  title: "Anshuman Pandey — Full-Stack & AI Developer",
  description:
    "Portfolio of Anshuman Pandey (MANIT Bhopal). Full-Stack & AI Developer building high-performance AI, real-time systems, and scalable SaaS applications.",
  keywords: [
    "Anshuman Pandey",
    "Full-Stack Developer",
    "AI Developer",
    "MANIT Bhopal",
    "Next.js",
    "LangChain",
    "FastAPI",
    "WebSockets",
    "MERN",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PortfolioProvider>
          <NotificationToast />
          {children}
        </PortfolioProvider>
      </body>
    </html>
  );
}
