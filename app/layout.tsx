import Link from "next/link";
import {Inter} from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({ subsets: ["latin"], display: "swap" });

// add the site-wide metadata here.
export const metadata = {
  title: "Sunrise Bakery",
  description: "Freshly baked goods for every occasion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="nav">
          <Link href="/">Menu</Link>
          <Link href="/about">About</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
