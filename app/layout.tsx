import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "6:32 Solutions — Independent Software Studio",
  description: "6:32 Solutions designs and engineers web applications, SaaS platforms and digital systems for startups and businesses.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
