import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils/utils";
import Providers from "@/components/providers/app-provider";
import { Suspense } from "react";
import { Toaster } from 'sonner';
import AuthProvider from "@/lib/AuthProvider";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Boxel Workspace",
  description: "Boxel workspace description",
};

// Delete
// import Script from "next/script";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "flex",
        "flex-col",
        "bg-primary",
        "dark:bg-secondary",
        "antialiased",
        "font-sans",
        geist.variable,
      )}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
          <Providers>
          <AuthProvider>
            <main>
            {children}
            </main>
          </AuthProvider>
            <Toaster />
          </Providers>
          </Suspense>
        </ThemeProvider>
      </body>
    {/* <Script src="/practice.js" strategy="afterInteractive" /> */}
    </html>
  );
}
