import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Variant Profit Analyzer – Track Margins Per SKU",
  description: "Analyze profit margins for every Shopify product variant. Factor in COGS, shipping, fees, and returns. Built for stores with 100+ SKUs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e9ee0c93-b905-4830-803c-9693f0499829"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
