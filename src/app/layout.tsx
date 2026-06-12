import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LeadPilot Command Centre",
  description: "AI-powered lead generation dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 min-h-screen`}
      >
        {/* Gradient Header */}
        <header className="bg-gradient-to-r from-rose-400 via-orange-300 to-yellow-200 border-b-4 border-black">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h1 className="text-3xl font-black text-black tracking-tight">
                LEAD<span className="bg-black text-white px-2 py-1 rounded-lg">PILOT</span>
              </h1>
              <nav className="flex gap-2 flex-wrap">
                <NavLink href="/" label="Home" />
                <NavLink href="/leads" label="Leads" />
                <NavLink href="/emails" label="Emails" />
                <NavLink href="/settings" label="Settings" />
              </nav>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 bg-white border-2 border-black rounded-full font-bold text-black hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
    >
      {label}
    </Link>
  );
}