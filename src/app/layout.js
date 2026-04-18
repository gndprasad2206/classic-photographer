import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Classic Photographer | Wedding & Event Photography in Kukatpally, Hyderabad",
  description: "Luxury wedding and event photography studio in Kukatpally, Hyderabad. Capturing moments that last forever with 7+ years of experience.",
  keywords: "Wedding Photography, Hyderabad, Kukatpally, Event Photography, Pre-wedding Shoots, Cinematic Videos",
};

import { ContentProvider } from "@/context/ContentContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans`}>
        <ContentProvider>
          {children}
        </ContentProvider>
      </body>
    </html>
  );
}
