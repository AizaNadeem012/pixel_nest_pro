
import { Syne } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import LenisProvider from "@/components/LenisProvider";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Pixel Nest — Premium Digital Agency",
  description:
    "We craft digital experiences that transform businesses. Award-winning web design, development, and branding services.",
  metadataBase: typeof process.env.VERCEL_URL !== 'undefined' && process.env.VERCEL_URL !== '' 
    ? new URL(`https://${process.env.VERCEL_URL}`) 
    : new URL('http://localhost:3000'),
  openGraph: {
    title: "Pixel Nest — Premium Digital Agency",
    description:
      "We craft digital experiences that transform businesses. Award-winning web design, development, and branding services.",
    type: "website",
    url: "/",
  },
  icons: { icon: "/favicon.ico" },
  keywords: [
    "web design",
    "web development",
    "digital agency",
    "branding",
    "UI/UX design",
  ],
  authors: [{ name: "Pixel Nest" }],
  creator: "Pixel Nest",
  robots: "index, follow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${syne.variable} antialiased`}>
        <Providers>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
