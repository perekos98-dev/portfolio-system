import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keystatic",
  robots: { index: false, follow: false },
};

// Root layout of the admin: no site header, footer, fonts or background (those are in (site)/layout.tsx).
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
