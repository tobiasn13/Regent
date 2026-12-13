import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const canela = localFont({
  src: "./fonts/CanelaText-Thin-Trial.otf",
  variable: "--font-canela",
  weight: "100 400",
  display: "swap",
});

const engraversGothic = localFont({
  src: "./fonts/EngraversGothic-Regular.otf",
  variable: "--font-engravers",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Regent Residences Jakarta | Prominent Sanctuary Above The City",
  description:
    "Exceptional living in Jakarta's Golden Triangle. Rising above Jakarta, Regent Residences redefines private living through legendary hospitality and architectural vision.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${canela.variable} ${engraversGothic.variable} h-full scroll-smooth antialiased`}
    >
      <body
        className={`${engraversGothic.className} min-h-full flex flex-col bg-[#faf2e8] text-[#043640]`}
      >
        {children}
      </body>
    </html>
  );
}
