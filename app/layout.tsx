import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aurenlabs.ai"),
  title: {
    default: "AUREN Labs | AUREN OS",
    template: "%s | AUREN Labs",
  },
  description:
    "AUREN OS is the enterprise AI operating layer connecting knowledge, workflows, meetings, agents, and future AIoT devices.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "AUREN Labs | AUREN OS",
    description:
      "The enterprise AI operating layer for knowledge, workflows, meetings, agents, and future AIoT devices.",
    url: "https://aurenlabs.ai",
    siteName: "AUREN Labs",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "AUREN OS enterprise AI operating layer",
      },
    ],
    locale: "zh_TW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AUREN Labs | AUREN OS",
    description:
      "The enterprise AI operating layer for knowledge, workflows, meetings, agents, and future AIoT devices.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
