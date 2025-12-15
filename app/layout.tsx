// Path: app/layout.tsx
// ... (existing imports)
import { ReduxProvider } from "@/redux/provider";
import { Toaster } from "sonner";
import AuthSessionInitializer from "@/components/AuthSessionInitializer";
import { Inter } from "next/font/google"; 

import "./globals.css"; 
import type { Metadata } from "next";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ACD Commerce",
  description: "Modern E-commerce Platform",
  icons: {
    icon: '/logo acd.png', // Reference your logo file here
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="">
        <ReduxProvider>
          {/* FIX: AuthSessionInitializer calls getMe() on initial load */}
          <AuthSessionInitializer> 
            {children}
          </AuthSessionInitializer>
          <Toaster position="top-center" richColors />
        </ReduxProvider>
      </body>
    </html>
  );
}