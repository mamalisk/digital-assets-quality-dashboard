import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { auth, signOut } from "@/auth";

export const metadata: Metadata = {
  title: "LSEG OKR Platform",
  description: "Manage OKRs for Digital Assets",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en">
      <body>
        <nav style={{ borderBottom: '1px solid var(--border)', padding: '1rem' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 0 }}>
            <Link href="/" style={{ fontWeight: 'bold', fontSize: '1.25rem', textDecoration: 'none', color: 'var(--foreground)' }}>
              LSEG Digital Assets OKRs
            </Link>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {session ? (
                <>
                  <Link href="/dashboard" className="btn">Dashboard</Link>
                  {session.user.role === 'ADMIN' && (
                    <Link href="/admin" className="btn">Admin</Link>
                  )}
                  <form action={async () => {
                    'use server';
                    await signOut();
                  }}>
                    <button type="submit" className="btn">Sign Out</button>
                  </form>
                </>
              ) : (
                <Link href="/api/auth/signin" className="btn btn-primary">Sign In</Link>
              )}
            </div>
          </div>
        </nav>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
