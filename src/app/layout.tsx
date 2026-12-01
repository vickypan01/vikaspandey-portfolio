import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikas Pandey | Senior Frontend Engineer & Technical Architect",
  description:
    "Portfolio of Vikas Pandey — Senior Frontend Engineer, Technical Architect, React and TypeScript specialist.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
