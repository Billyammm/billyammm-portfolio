import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const siteUrl = "https://billyammm-portfolio.vercel.app";
const title = "Billyammm (fwydrice) | Full-Stack Web & Mobile Developer";
const description =
  "Billyammm builds cross-platform Flutter apps and full-stack Next.js platforms with realtime databases and tactile Liquid Glass UI/UX.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Billyammm Portfolio",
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
      <body className="font-sans">{children}</body>
    </html>
  );
}
