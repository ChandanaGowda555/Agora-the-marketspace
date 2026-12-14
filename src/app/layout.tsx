import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agora Marketspace | Premium B2B Service Partner Ecosystem",
  description:
    "One market. Many services. Endless possibilities. Agora Marketspace is the premium ecosystem connecting global companies with verified vendors in CNC machining, PCB design, software development, AI engineering, logistics, and consulting.",
  keywords: [
    "B2B marketplace",
    "specialized services",
    "manufacturing sourcing",
    "CNC machining",
    "PCB design",
    "injection molding",
    "AI consulting",
    "vendor management",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans bg-ivory text-dark">
        {children}
      </body>
    </html>
  );
}
