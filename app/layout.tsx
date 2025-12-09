// 




import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/redux/provider";
import { Toaster } from "sonner";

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
    <html lang="en" suppressHydrationWarning> {/* Added for dark mode compatibility */}
      <body className={inter.className}>
        <ReduxProvider>
          {children}
          <Toaster position="top-center" richColors /> {/* <-- Use Sonner Toaster */}
        </ReduxProvider>
      </body>
    </html>
  );
}