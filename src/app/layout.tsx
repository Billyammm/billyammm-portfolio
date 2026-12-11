import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const siteUrl = "https://billyammm-portfolio.vercel.app";
const fullName = "Billy Joe V. Almiro";
const title = `${fullName} · Billyammm (fwydrice) | Full-Stack Web & Mobile Developer`;
const description = `${fullName} (Billyammm) builds cross-platform Flutter apps and full-stack Next.js platforms backed by secure, scalable databases and APIs.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  authors: [{ name: fullName, url: siteUrl }],
  creator: fullName,
  keywords: [fullName, "Billyammm", "fwydrice", "Full-Stack Developer", "Flutter", "Next.js"],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${fullName} Portfolio`,
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#06070A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* restore DEV/GAMER mode before first paint so the accent never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("mode")==="gamer")document.documentElement.dataset.mode="gamer"}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
