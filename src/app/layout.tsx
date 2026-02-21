import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Eligix | AI-Powered Placement Portal',
  description: 'The smart bridge between students and top-tier recruiters.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background min-h-screen">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
