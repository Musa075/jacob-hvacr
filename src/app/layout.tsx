import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCallButton from "@/components/layout/FloatingCallButton";
import StickyCTA from "@/components/layout/StickyCTA";
import { BUSINESS_INFO } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://www.jacobshvacr.com"),
  title: {
    default: "Jacob's HVACR | Heating, Cooling & Refrigeration Wenatchee WA",
    template: "%s | Jacob's HVACR Wenatchee WA"
  },
  description: "Jacob's HVACR offers professional heating, furnace repair, AC installation, heat pump services, and commercial refrigeration in Wenatchee, WA. Call (509) 293-1441 today.",
  keywords: [
    "HVAC Wenatchee WA",
    "AC Repair Wenatchee",
    "Furnace Repair Wenatchee",
    "Heating and Cooling Wenatchee",
    "Emergency HVAC Wenatchee",
    "Heat Pump Services Wenatchee",
    "Commercial Refrigeration Wenatchee",
    "Jacob's HVACR",
    "Jacob Gillaspie"
  ],
  authors: [{ name: "Jacob's HVACR" }],
  creator: "Jacob's HVACR",
  publisher: "Jacob's HVACR",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Jacob's HVACR | Heating, Cooling & Refrigeration Wenatchee WA",
    description: "Professional HVAC repairs, AC installs, furnace checkups, and commercial refrigeration in Wenatchee and Douglas counties.",
    url: "http://www.jacobshvacr.com",
    siteName: "Jacob's HVACR",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-light text-brand-dark">
        {/* Sticky Header */}
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-grow">{children}</main>
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Mobile CTAs */}
        <FloatingCallButton />
        <StickyCTA />
      </body>
    </html>
  );
}
