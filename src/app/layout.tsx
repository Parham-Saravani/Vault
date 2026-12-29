import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import { Metadata } from "next";
import { LayoutProp } from "@/types/type";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Vault",
    template: "%s | Vault",
  },
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  variable: "--font-inter",
});

const gortesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-gortesk",
  weight: ["300", "500", "400"],
});

export default function RootLayout({ children }: LayoutProp) {
  return (
    <html lang="en" className={` h-full `}>
      <body
        className={`flex h-screen overflow-hidden ${inter.variable} ${gortesk.variable}`}
      >
        {children}
        <Toaster position="top-right" expand/>
      </body>
    </html>
  );
}
