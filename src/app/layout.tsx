import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "StrategicWave — Make every visit matter",
  description:
    "StrategicWave by Halfwave Platforms helps independent businesses build customer loyalty with digital wallet passes, rewards and intelligent engagement.",
  openGraph: {
    type: "website",
    title: "StrategicWave — Make every visit matter",
    description:
      "Digital wallet loyalty cards, rewards and customer insights for local businesses. By Halfwave Platforms.",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='162 162 700 700'%3E%3Cg transform='rotate(-8 512 512)'%3E%3Crect x='162' y='162' width='700' height='700' rx='210' fill='%23d8ff63'/%3E%3Cg fill='none' stroke='%230b1713' stroke-width='70' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M337 687L687 337'/%3E%3Cpath d='M473.75 337H687V550.25'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1713",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
