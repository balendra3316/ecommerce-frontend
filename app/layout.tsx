// Path: app/layout.tsx
// ... (existing imports)
import { ReduxProvider } from "@/redux/provider";
import { Toaster } from "sonner";
import AuthSessionInitializer from "@/components/AuthSessionInitializer";
import { Inter } from "next/font/google"; 

import "./globals.css"; 


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "ACD Ecommerce ",
  description: "Soul Skool Official Ecommerce Website",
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