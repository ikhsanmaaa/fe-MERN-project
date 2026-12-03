import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "../utils/providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/libs/auth/auth";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Acara | Live Events & Concert Ticketing",
    template: "%s | Acara",
  },
  description:
    "Discover upcoming concerts, festivals, and live experiences. Book verified tickets quickly on Acara.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en" className="light">
      <body
        className={`${plusJakartaSans.variable} font-sans bg-[#FAF9F6] text-[#141417] antialiased`}
      >
        <Providers session={session}>{children}</Providers>
      </body>
    </html>
  );
}
