import "./globals.css";
import Menu from "@/components/Menu/Menu";
import { Inter, Space_Grotesk } from "next/font/google";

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
      <body className={`flex h-screen ${inter.variable} ${gortesk.variable}`}>
        <Menu />
        <div className="w-full h-full">{children}</div>
      </body>
    </html>
  );
}
