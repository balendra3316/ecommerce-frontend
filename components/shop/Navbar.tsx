// Path: components/shop/Navbar.tsx
"use client";

import Link from 'next/link';
import { ShoppingCart, User, LogOut, Package, Menu } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store';
import { logoutUser, getMe } from '@/redux/slices/authSlice';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
//import { fetchCart } from '@/redux/slices/cartSlice';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import CartSheet from './CartSheet';
import { clearCartState, fetchCart } from '@/redux/slices/cartSlice';

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { currentCart } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItemCount = useMemo(() => currentCart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0, [currentCart]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    } else {
      // Clear cart state if user logs out
      dispatch(clearCartState()); // <-- Clear cart when unauthenticated
    }
  }, [isAuthenticated, dispatch]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      localStorage.removeItem('token');
      router.push('/login');
      toast.success('Logged out successfully');
    } catch (error: any) {
      toast.error('Logout failed');
    }
  };

  const menuItems = [
    { name: 'Shop Home', href: '/shop' },
    
  ];

  const authMenu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <User className="h-5 w-5" />
          <span className="sr-only">User menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          {user?.email || user?.name}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push('/shop/orders')}>
          <Package className="mr-2 h-4 w-4" />
          My Orders
        </DropdownMenuItem>
        {/* <DropdownMenuItem onClick={() => router.push('/shop/profile')}>
          <User className="mr-2 h-4 w-4" />
          Profile
        </DropdownMenuItem> */}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const unauthButtons = (
    <Button variant="default" onClick={() => router.push('/login')}>
      Login / Register
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/shop" className="flex items-center space-x-2">
          <img src="/logo acd.png" alt="ACD Shop Logo" className="h-12 w-12 object-contain" />
          <span className="font-bold text-lg"> Shop</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          {/* {menuItems.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {item.name}
            </Link>
          ))} */}
        </nav>

        {/* Right Side Icons/Buttons */}
        <div className="flex items-center space-x-4">
          
          {/* Cart Button */}
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-xs flex items-center justify-center text-primary-foreground">
                    {cartItemCount}
                  </span>
                </Button>
            </SheetTrigger>
            <CartSheet currentCart={currentCart} setIsCartOpen={setIsCartOpen} />
          </Sheet>

          {/* Auth Menu / Login Button */}
          {isAuthenticated ? authMenu : unauthButtons}

          {/* Mobile Menu Toggle (Basic) */}
          {/* <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col space-y-4 pt-4">
                {menuItems.map((item) => (
                  <Link key={item.name} href={item.href} className="text-lg font-medium hover:text-primary">
                    {item.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet> */}

        </div>
      </div>
    </header>
  );
}