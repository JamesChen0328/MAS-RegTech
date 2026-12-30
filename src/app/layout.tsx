import type { Metadata } from "next";
import localFont from "next/font/local";
import { LatestTicker } from "@/components/LatestTicker";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { latestDatedRecords, snapshotDayLabel } from "@/lib/latest";
import { loadDemoData } from "@/lib/load-data";
import "./globals.css";

const sans = localFont({
  src: "../fonts/SourceSans3-Variable.ttf",
  display: "swap",
  variable: "--font-sans",
  weight: "200 900",
});

const serif = localFont({
  src: "../fonts/SourceSerif4-Variable.ttf",
  display: "swap",
  variable: "--font-serif",
  weight: "200 900",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const metadataBase = new URL("https://jameschen0328.github.io");
const title = "MAS RegTech & Policy-Mapping";
const description =
  "Citation-grounded MAS Payment Services Act regulatory intelligence for MPI and SPI compliance teams and Singapore consultancies. Informational use only — not legal advice.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · MAS RegTech",
  },
  description,
  applicationName: "MAS RegTech",
  authors: [{ name: "MAS RegTech" }],
  metadataBase,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "MAS RegTech",
    images: [
      {
        url: `${basePath}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "MAS RegTech & Policy-Mapping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${basePath}/og.jpg`],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { poll } = await loadDemoData();
  const latest = latestDatedRecords(poll.records, 10);
  const snapshotLabel = snapshotDayLabel(poll.poll_metadata.generated_at);

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader />
        <LatestTicker records={latest} snapshotLabel={snapshotLabel} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
