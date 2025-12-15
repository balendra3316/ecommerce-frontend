// Path: app/shop/layout.tsx
import React from 'react';
import Navbar from '@/components/shop/Navbar';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      {/* Footer can be added here later */}
    </div>
  );
}