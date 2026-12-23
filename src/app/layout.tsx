import Header from "@/components/Header/Header";
import "./globals.css";
import Menu from "@/components/Menu/Menu";
import { Inter, Space_Grotesk } from "next/font/google";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Vault",
    template: "%s | Vault",
  },
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "500", "600"],
  variable: "--font-inter",
});

const gortesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-gortesk",
  weight: ["300", "500", "400"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={` h-full `}>
      <body
        className={`flex h-screen overflow-hidden ${inter.variable} ${gortesk.variable}`}
      >
        <Menu />
        <div className="w-full h-full overflow-y-scroll hide-scrollbar">
          <Header />
          <div className="px-8 py-8 pt-25 max-md:px-4 max-md:py-5 max-md:pt-25">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
