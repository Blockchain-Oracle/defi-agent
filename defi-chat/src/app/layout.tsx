import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeFi Research Agent | AI-Powered DeFi Intelligence",
  description: "AI-powered DeFi research assistant. Get real-time market data, analyze tokens, discover trending pools, and make informed decisions through conversation.",
  keywords: ["DeFi", "AI", "Research", "MCP", "Crypto", "Blockchain", "Agent"],
  authors: [{ name: "NullShot Labs" }],
  openGraph: {
    title: "DeFi Research Agent",
    description: "Talk to DeFi. Research, analyze, discover - through conversation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
