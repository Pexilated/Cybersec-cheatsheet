import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cybersec Field Manual",
  description:
    "A dark-mode terminal-themed cheat sheet and interactive toolkit for cybersecurity students — Linux/Windows CLI, Nmap, ports, reverse shells, OWASP, CIDR, and cert acronyms.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-zinc-950 font-mono text-zinc-200 antialiased">
        {children}
      </body>
    </html>
  );
}
