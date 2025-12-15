// Path: components/shop/OrderHistoryCard.tsx (New File)
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
// Assuming you have a Badge UI component, using direct classes for now
import { Separator } from '@/components/ui/separator'; // Assuming you have a Separator UI component

interface OrderItem {
    name: string;
    image: string;
    price: number;
    quantity: number;
    size: string;
}

interface Order {
    _id: string;
    orderStatus: 'New' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
    totalAmount: number;
    paymentMethod: string;
    orderItems: OrderItem[];
    createdAt: string;
    shippingAddress: any;
}

interface OrderHistoryCardProps {
    order: Order;
}

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Delivered': return 'bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold';
        case 'Shipped': return 'bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold';
        case 'Cancelled': return 'bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold';
        case 'New': return 'bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold';
        default: return 'bg-gray-500 text-white px-2 py-1 rounded text-xs font-semibold';
    }
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

// Assuming a basic Separator component that is available
function BasicSeparator() {
    return <div className="h-px w-full bg-border my-3" />;
}

export default function OrderHistoryCard({ order }: OrderHistoryCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Card className="w-full transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50">
                <div className="flex flex-col space-y-1">
                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        Order ID: <span className="text-primary font-mono">{order._id.substring(0, 8)}...</span>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                        Placed On: {formatDate(order.createdAt)}
                    </p>
                </div>
                <div className="flex items-center space-x-4">
                    <span className={getStatusBadge(order.orderStatus)}>
                        {order.orderStatus}
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => setIsExpanded(!isExpanded)}>
                        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </Button>
                </div>
            </CardHeader>
            
            <CardContent className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-base font-medium">Total Paid:</span>
                    <span className="text-xl font-bold text-green-600">₹{order.totalAmount.toFixed(2)}</span>
                </div>
                
                {isExpanded && (
                    <>
                        <BasicSeparator />
                        <h3 className="text-lg font-semibold">Items ({order.orderItems.length})</h3>
                        <div className="space-y-3">
                            {order.orderItems.map((item, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <Image
                                        src={item.image || 'https://via.placeholder.com/40'}
                                        alt={item.name}
                                        width={40}
                                        height={40}
                                        className="rounded object-cover"
                                        unoptimized // Use unoptimized for placeholders
                                    />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{item.name}</p>
                                        <p className="text-xs text-muted-foreground">Size: {item.size} | Qty: {item.quantity}</p>
                                    </div>
                                    <span className="text-sm font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <BasicSeparator />
                        <h3 className="text-lg font-semibold">Shipping To</h3>
                        <p className="text-sm text-muted-foreground">
                            {order.shippingAddress.shipping_name}, {order.shippingAddress.shipping_phone}
                            <br/>
                            {order.shippingAddress.shipping_address_line1}, {order.shippingAddress.shipping_city}, {order.shippingAddress.shipping_pincode}
                        </p>
                    </>
                )}
            </CardContent>
        </Card>
    );
}