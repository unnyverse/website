import type { Metadata } from "next";
import { Baloo_2, Open_Sans } from "next/font/google";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-sans" });
// Rounded, friendly headline font (made by Ek Type, an Indian type studio). Used on the home page.
const baloo = Baloo_2({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Unny Nambudiripad", template: "%s · Unny Nambudiripad" },
  description:
    "Unny Nambudiripad collaborates to create a more compassionate and just world — for animals, peace, workers and more.",
  // Keep search engines from listing the site. To allow it, delete this line and the
  // X-Robots-Tag header in vercel.json.
  robots: { index: false, follow: false },
  // Lets feed readers find the blog's RSS feed from any page.
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: "Unny Nambudiripad · Blog" }] } },
};

// The small menu Unny asked for. Shown in the header and the footer.
// Blog is footer-only (Unny asked to take it out of the header).
const menu = [
  { href: "/contact/", label: "Contact me" },
  { href: "/mailing-list/", label: "Mailing list" },
  { href: "/events/", label: "Events" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} ${baloo.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="logo" aria-label="Unny Nambudiripad, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/site/logo.png" alt="Unny Nambudiripad" width={190} height={50} />
            </Link>
            <nav className="small-menu" aria-label="Main">
              {menu.map((m) => (
                <Link key={m.href} href={m.href}>
                  {m.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="wrap main">{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-inner">
            <nav className="small-menu" aria-label="Footer">
              {menu.map((m) => (
                <Link key={m.href} href={m.href}>
                  {m.label}
                </Link>
              ))}
              <Link href="/blog/">Blog</Link>
              <Link href="/resources/">Resources</Link>
              <Link href="/resume/">Resume</Link>
            </nav>
            <p className="fine">© {new Date().getFullYear()} Unny Nambudiripad · pronouns: he / him / his</p>
            <p className="fine">
              Except where noted, this work is licensed under a{" "}
              <a href="https://creativecommons.org/licenses/by-nc/4.0/" rel="license">
                Creative Commons Attribution-NonCommercial 4.0 International License
              </a>
              .
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
