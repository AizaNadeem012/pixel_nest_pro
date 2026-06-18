import "../globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: "The Pixel Nest — Alt Layout",
  description: "Alternate aesthetic with light luxury vibe.",
};

export default function AltLayout({ children }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}


