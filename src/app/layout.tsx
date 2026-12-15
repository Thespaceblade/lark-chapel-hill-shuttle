import type { Metadata, Viewport } from "next";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import JidBar from "@/components/JidBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://larkshuttle.jasonindata.com"),
  title: "Lark Shuttle · JasonInData",
  description: "Live Lark Chapel Hill Express and Regular shuttle tracker.",
  openGraph: {
    title: "LARK Shuttle Tracker",
    description: "Live Lark Chapel Hill Express and Regular shuttle tracker.",
    url: "/",
    siteName: "JasonInData",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "LARK Shuttle Tracker" },
  applicationName: "LARK",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "LARK",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JidBar project="lark-shuttle" name="Lark Shuttle" theme="dark" />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
