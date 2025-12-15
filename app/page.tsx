// Path: app/page.tsx

"use client";
import Image from 'next/image';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store'; // Assuming this path is correct
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Loader2, ShoppingBag } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  // Get the necessary state from Redux
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // 1. If we are done loading AND the user is authenticated, redirect to the shop
    if (!isLoading && isAuthenticated) {
      router.replace('/shop');
    }
    // Note: We intentionally do NOT dispatch getMe() here. 
    // The session should be initialized by a component higher up (like AuthSessionInitializer/Layout).
    // We only react to the existing state.
  }, [isAuthenticated, isLoading, router]);

  // 2. Show a loading state while authentication is being checked (on initial load/refresh)
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-3 text-lg text-muted-foreground">Checking session...</p>
      </div>
    );
  }
  
  // 3. If loading is complete and user is authenticated, return null 
  //    (The useEffect hook above will handle the redirect, preventing flicker)
  if (isAuthenticated) {
      return null;
  }

  // 4. If loading is complete and user is NOT authenticated, show the landing page content
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-center p-4">
      
      <div className="mb-8 flex flex-col items-center">
        {/* Using the next/image component for optimization (Image source is relative to /public) */}
        <Image 
          src="/community-info.jpg" 
          alt="ACD Commerce Logo" 
          width={160}  // Set the actual width of your logo
          height={160} // Set the actual height of your logo
          className="rounded-full" // Example class if you want a circular logo
        />
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-50 mt-4">
          ACD Commerce
        </h1>
      </div>

      <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-xl">
        Your one-stop destination for the latest trends and quality products of Anyone Can Dance.
      </p>

      {/* Primary Call to Action */}
      <Link href="/shop" passHref>
        <Button 
          size="lg" 
          className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105 mb-6"
        >
          <ShoppingBag className="h-6 w-6 mr-3" />
          Shop Now
        </Button>
      </Link>

      {/* Authentication Links for Guest Users */}
      <div className="flex space-x-4">
        <Link href="/login" passHref>
          <Button variant="link" className="text-lg text-primary dark:text-primary-foreground hover:underline">
            Login
          </Button>
        </Link>
        <Link href="/register" passHref>
          <Button variant="link" className="text-lg text-primary dark:text-primary-foreground hover:underline">
            Register
          </Button>
        </Link>
      </div>
      
    </div>
  );
}