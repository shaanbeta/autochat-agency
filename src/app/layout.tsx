import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AutoChat AI — Your Business, Always On",
  description:
    "Never miss a customer again. We build AI chatbots for local businesses that answer questions 24/7. One-time setup, no monthly fees.",
  keywords: "AI chatbot, small business, customer service, automation",
  openGraph: {
    title: "AutoChat AI — Your Business, Always On",
    description: "Never miss a customer again. AI chatbots for local businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
