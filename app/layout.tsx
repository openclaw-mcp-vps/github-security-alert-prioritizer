import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Security Alert Prioritizer",
  description: "Prioritize GitHub security alerts by business impact. Analyze vulnerabilities, code usage patterns, and business context to rank alerts by actual risk."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5ee399e0-d910-4c7e-95e4-18388ac6f5a9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
