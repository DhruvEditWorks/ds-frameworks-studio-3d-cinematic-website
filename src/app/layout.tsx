import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { type ReactNode } from "react";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DS Frameworks Studio",
  description:
    "A cinematic 3D website for DS Frameworks Studio, focused on films, documentaries, AI filmmaking, and social storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
