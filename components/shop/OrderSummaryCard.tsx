// Path: components/shop/OrderSummaryCard.tsx
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator'; // Assuming you have a Separator UI component
import { ShoppingCart } from 'lucide-react';

interface CartItem {
    name: string;
    price: number;
    quantity: number;
}

interface OrderSummaryCardProps {
    cart: { items: CartItem[] } | null;
    total: number;
}

export default function OrderSummaryCard({ cart, total }: OrderSummaryCardProps) {
    if (!cart || cart.items.length === 0) {
        return null;
    }

    return (
        <Card className="sticky top-20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShoppingCart /> Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {cart.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{item.name} (x{item.quantity})</span>
                            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
                {/* Assuming shipping is free or calculated later */}
                <div className="flex justify-between text-sm text-green-600">
                    <span>Shipping</span>
                    <span>FREE</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold text-primary">
                    <span>Order Total</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
    );
}