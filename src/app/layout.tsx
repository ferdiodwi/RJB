import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const barlowCondensed = localFont({
  variable: "--font-display",
  src: [
    { path: "./fonts/barlow-condensed-extrabold.woff2", weight: "800", style: "normal" },
    { path: "./fonts/barlow-condensed-extrabold-italic.woff2", weight: "800", style: "italic" },
  ],
});
const anton = localFont({
  variable: "--font-anton",
  src: "./fonts/anton.woff2",
  weight: "400",
  style: "normal",
});
const plusJakarta = localFont({
  variable: "--font-sans",
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: "GARASI RJB | Bengkel Performance & Modifikasi Motor",
  description:
    "Servis berkala, perbaikan kelistrikan, bore-up, ECU tuning, dan setup balap di Garasi RJB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${anton.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F2EE] text-[#181A1F] font-sans selection:bg-[#C23D0A] selection:text-[#FFFFFF]">
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
