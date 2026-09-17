import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KVM Home Lift | Home Lift Solutions in Karaikudi",
  description:
    "KVM Home Lift provides modern and reliable residential lift solutions from Karaikudi, Tamil Nadu.",
  icons: {
    icon: "/images/Company-og-img.jpeg",
  },
  verification: {
    google: "XHDn3TZCwqP0hgf3u7XdF2pb3TNq1HScOX9k",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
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