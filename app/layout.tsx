import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://luispoolmastichari.com"),
  title: {
    default: "Luis Pool Mastichari | Studios & Family Apartments in Kos",
    template: "%s | Luis Pool Mastichari",
  },
  description:
    "Family-run studios and apartments with a pool in Mastichari, Kos. Contact Nikos and Paola directly for availability.",
  icons: undefined,
  openGraph: {
    type: "website",
    siteName: "Luis Pool Mastichari",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
