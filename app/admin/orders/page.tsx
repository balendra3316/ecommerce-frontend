"use client";
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchAdminOrders, updateOrderStatus, Order } from '@/redux/slices/adminOrderSlice';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { unwrapResult } from '@reduxjs/toolkit';
import { Package, Truck, CheckCircle, Clock, XCircle, Printer } from 'lucide-react';

// Helper to get status color/icon
const getStatusBadge = (status: string) => {
  switch (status) {
    case 'New': return <span className="flex items-center gap-1 text-blue-600 bg-blue-100 px-2 py-1 rounded text-xs"><Clock className="w-3 h-3"/> New</span>;
    case 'Packed': return <span className="flex items-center gap-1 text-orange-600 bg-orange-100 px-2 py-1 rounded text-xs"><Package className="w-3 h-3"/> Packed</span>;
    case 'Shipped': return <span className="flex items-center gap-1 text-purple-600 bg-purple-100 px-2 py-1 rounded text-xs"><Truck className="w-3 h-3"/> Shipped</span>;
    case 'Delivered': return <span className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded text-xs"><CheckCircle className="w-3 h-3"/> Delivered</span>;
    case 'Cancelled': return <span className="flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded text-xs"><XCircle className="w-3 h-3"/> Cancelled</span>;
    default: return <span>{status}</span>;
  }
};

export default function AdminOrdersPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { orders, isLoading } = useSelector((state: RootState) => state.adminOrders);

  useEffect(() => {
    dispatch(fetchAdminOrders());
  }, [dispatch]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await dispatch(updateOrderStatus({ id, status: newStatus })).then(unwrapResult);
      toast.success(`Order marked as ${newStatus}`);
    } catch (err: any) {
      toast.error(err.message || "Failed to update status");
    }
  };
  const handlePrintClick = (orderId: string) => {
    // Opens the print page in a new tab
    window.open(`/admin/orders/${orderId}/print`, '_blank');
  };

  const statusOptions = ['New', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders Management</h1>
      
      {isLoading && <p>Loading orders...</p>}

      <div className="grid gap-6">
        {orders.map((order: Order) => (
          <Card key={order._id} className="relative">
            <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/50 pb-4 border-b">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <CardTitle className="text-lg">Order #{order._id.slice(-6).toUpperCase()}</CardTitle>
                  <CardDescription className="text-xs font-mono">{order._id}</CardDescription>
                  <p className="text-sm text-muted-foreground mt-1">
                    Placed on: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
              <Button 
                    size="sm" 
                    variant="outline" 
                    className="gap-2 bg-white hover:bg-zinc-100"
                    onClick={() => handlePrintClick(order._id)}
                  >
                    <Printer className="w-4 h-4" /> Print Label
                  </Button>

                  {getStatusBadge(order.orderStatus)}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Update:</span>
                    <select 
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                      value={order.orderStatus}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      disabled={order.orderStatus === 'Delivered' || order.orderStatus === 'Cancelled'}
                    >
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Order Details */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Items</h4>
                  <ul className="space-y-3">
                    {order.orderItems.map((item, idx) => (
                      <li key={idx} className="flex justify-between text-sm items-center border-b pb-2 last:border-0">
                        <div>
                          <span className="font-medium">{item.name}</span>
                          <div className="text-xs text-muted-foreground">Size: {item.size} | Qty: {item.quantity}</div>
                        </div>
                        <div className="font-mono">₹{item.price * item.quantity}</div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t font-bold">
                    <span>Total Amount</span>
                    <span>₹{order.totalAmount}</span>
                  </div>
                </div>

                {/* Customer & Shipping */}
                <div className="text-sm space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-muted-foreground">Customer</h4>
                    <p className="font-medium">{order.user?.name || order.shippingAddress.shipping_name}</p>
                    <p className="text-muted-foreground">{order.user?.email || order.shippingAddress.shipping_email}</p>
                    <p className="text-muted-foreground">Ph: {order.shippingAddress.shipping_phone}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-muted-foreground">Shipping Address</h4>
                    <p>{order.shippingAddress.shipping_address_line1}</p>
                    {order.shippingAddress.shipping_address_line2 && <p>{order.shippingAddress.shipping_address_line2}</p>}
                    <p>{order.shippingAddress.shipping_city} - {order.shippingAddress.shipping_pincode}</p>
                    <p>{order.shippingAddress.shipping_state}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-muted-foreground">Payment</h4>
                    <p className="font-mono">{order.paymentMethod}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {orders.length === 0 && !isLoading && (
          <p className="text-center text-muted-foreground py-10">No orders found.</p>
        )}
      </div>
    </div>
  );
}