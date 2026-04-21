import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sean Pesis — Full-Stack AI Engineer",
  description:
    "Portfolio of Sean Pesis, a Full-Stack AI Engineer specializing in scalable backends, modern frontends, and production AI systems.",
  keywords: ["Full-Stack", "AI Engineer", "React", "Next.js", "TypeScript", "Node.js"],
  authors: [{ name: "Sean Pesis" }],
  openGraph: {
    title: "Sean Pesis — Full-Stack AI Engineer",
    description: "Full-Stack AI Engineer building scalable systems and AI pipelines.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body style={{ fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
