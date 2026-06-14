import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Toaster } from "sonner";

import "@/app/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "EchoNote Admin Transcription Dashboard",
  description: "Admin-only audio transcription dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <Toaster
          richColors
          position="top-right"
          theme="dark"
          toastOptions={{
            className: "!border !border-[var(--border)] !bg-[var(--card)] !text-[var(--foreground)] !shadow-[var(--shadow)]",
          }}
        />
      </body>
    </html>
  );
}
