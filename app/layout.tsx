import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AdMotion AI",
  description: "AI Video Advertising Studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
