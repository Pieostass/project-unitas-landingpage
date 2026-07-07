import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VAD Enterprise Solution Hub | Next-Gen Infrastructure & Resiliency",
  description: "Global Value Added Distributor Solution Portal. Unifying VMware virtualization, Commvault backup orchestration, ExaGrid immutable storage, and AWS cloud vaults for Banks, Governments, and Healthcare.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
