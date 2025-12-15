// Path: app/shop/payment-success/page.tsx
"use client";

import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Package } from 'lucide-react';
import { clearOrderState } from '@/redux/slices/orderSlice';

export default function PaymentSuccessPage() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    
    // Clean up order state when leaving the page.
    useEffect(() => {
        // This ensures the currentOrder state is cleared when the user navigates away,
        // but keeps it available for the initial load of this page.
        return () => {
            dispatch(clearOrderState());
        };
    }, [dispatch]);

    // If no order ID, redirect immediately (safety check)
    if (!orderId) {
        router.replace('/shop');
        return null;
    }
    
    // FIX: Render static success page immediately, relying only on orderId from URL.
    return (
        <div className="container mx-auto py-12 text-center">
            <Card className="max-w-lg mx-auto border-green-500 shadow-lg">
                <CardHeader className="items-center space-y-2">
                    <CheckCircle className="h-12 w-12 text-green-500" />
                    <CardTitle className="text-3xl text-green-600">Order Confirmed!</CardTitle>
                    <CardDescription>
                        Your order has been successfully placed.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-lg font-semibold text-foreground">
                        Order ID: <span className="font-mono text-primary">#{orderId}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Thank you for your purchase. You can check the status in your order history.
                    </p>
                    
                    <div className="flex justify-center gap-4 pt-4">
                        {/* Button to check order details */}
                        <Button onClick={() => router.push('/shop/orders')} variant="secondary" className="gap-2">
                            <Package className="h-4 w-4" /> View My Orders
                        </Button>
                        
                        {/* Button to continue shopping */}
                        <Button onClick={() => router.push('/shop')}>
                            Continue Shopping
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}