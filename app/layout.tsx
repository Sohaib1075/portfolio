import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Sohaib | SOC Analyst",
  description:
    "Muhammad Sohaib is a Level 1 SOC Analyst focused on security operations, threat detection, and incident triage.",
  applicationName: "Muhammad Sohaib Portfolio",
  openGraph: {
    title: "Muhammad Sohaib | SOC Analyst",
    description:
      "Security Operations, Threat Detection, and evidence-led incident investigation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
