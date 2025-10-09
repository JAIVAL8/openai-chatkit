import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentKit demo",
  description: "Demo of ChatKit with hosted workflow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://cdn.platform.openai.com/deployments/chatkit/chatkit.js"
          strategy="beforeInteractive"
        />
      </head>
     <div className="fixed top-0 left-0 w-full z-50 bg-black text-gray-200 text-center py-2 text-xl font-semibold antialiased border-b border-neutral-800">

      🚀 Welcome to My Research Website!
    </div>

      <body  className="bg-black text-white pt-8 antialiased">{children}</body>
    </html>
  );
}
