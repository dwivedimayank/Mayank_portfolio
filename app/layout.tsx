import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mayank Dwivedi | Senior Software Engineer",
  description: "Senior Software Engineer working across enterprise automation, DevOps, SQL and Generative AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
