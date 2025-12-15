// Path: app/shop/orders/page.tsx (New File - User Orders and Address Management)
"use client";

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchUserOrders } from '@/redux/slices/orderSlice';
import { fetchAddresses } from '@/redux/slices/addressSlice';
import { toast } from 'sonner';

import OrderHistoryCard from '@/components/shop/OrderHistoryCard';
import AddressManager from '@/components/shop/AddressManager'; 
import { Button } from '@/components/ui/button';
import { Loader2, Package, Home, ListOrdered } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function UserOrdersPage() {
    const dispatch = useDispatch<AppDispatch>();
    const { userOrders, isLoading: isOrderLoading, error: orderError } = useSelector((state: RootState) => state.order);
    const { user } = useSelector((state: RootState) => state.auth);
    const [activeTab, setActiveTab] = useState<'orders' | 'addresses'>('orders');

    // Fetch data on component mount
    useEffect(() => {
        if (user) {
            dispatch(fetchUserOrders());
            dispatch(fetchAddresses());
        }
    }, [dispatch, user]);

    // Handle initial loading states
    if (isOrderLoading && userOrders.length === 0) {
        return <div className="p-12 text-center text-lg"><Loader2 className="animate-spin inline-block mr-2" /> Loading Orders...</div>;
    }
    
    // Handle Orders Tab Content
    const renderOrdersContent = () => {
        if (orderError) {
            return <p className="text-red-500">Error fetching orders: {orderError}</p>;
        }
        
        if (userOrders.length === 0) {
            return (
                <div className="text-center p-10 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <ListOrdered className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                    <p className="text-lg font-semibold">You haven't placed any orders yet.</p>
                    <Button variant="link" onClick={() => window.location.href = '/shop'}>Start Shopping</Button>
                </div>
            );
        }

        return (
            <div className="space-y-4">
                {userOrders.map((order) => (
                    // Note: Order model needs 'createdAt', 'orderStatus', 'shippingAddress' properties for this to work
                    <OrderHistoryCard key={order._id} order={order} />
                ))}
            </div>
        );
    };

    // Handle Address Tab Content
    const renderAddressesContent = () => {
        // AddressManager handles its own internal loading, add/edit/delete logic
        return <AddressManager />;
    };


    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-extrabold mb-6 flex items-center gap-3">
                <Package className="h-6 w-6" />
                My Account
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6">Welcome, {user?.name || user?.email}!</p>

            {/* Tab Navigation */}
            <div className="flex border-b mb-6 space-x-2">
                <Button 
                    variant={activeTab === 'orders' ? 'secondary' : 'ghost'} 
                    onClick={() => setActiveTab('orders')}
                    className="rounded-b-none gap-2 text-base font-semibold"
                >
                    <ListOrdered className="h-5 w-5" /> Order History
                </Button>
                <Button 
                    variant={activeTab === 'addresses' ? 'secondary' : 'ghost'} 
                    onClick={() => setActiveTab('addresses')}
                    className="rounded-b-none gap-2 text-base font-semibold"
                >
                    <Home className="h-5 w-5" /> Saved Addresses
                </Button>
            </div>

            {/* Tab Content */}
            <Card>
                <CardContent className="p-6 min-h-[400px]">
                    {activeTab === 'orders' ? renderOrdersContent() : renderAddressesContent()}
                </CardContent>
            </Card>
            
        </div>
    );
}