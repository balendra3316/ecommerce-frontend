"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axiosInstance from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { toast } from 'sonner';

export default function PrintOrderPage() {
  const params = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Store Config (Hardcoded for now, or fetch from DB/Env)
  const STORE_INFO = {
    name: "Soul Skool / Anyone Can Dance",
    address: "Flat No 301, Tower 6, TVH Vista Heights",
    address2: "Kallimadai, Trichy Road",
    city: "Coimbatore",
    state: "Tamil Nadu",
    pincode: "641005",
    phone: "07013149085",
    gst: "33AYLPV0609F1ZG" // Example from your sample
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        // Assuming your backend supports fetching by ID
        const response = await axiosInstance.get(`/orders/${params.id}`);
        setOrder(response.data.data || response.data);
      } catch (error) {
        toast.error("Error fetching order");
      } finally {
        setLoading(false);
      }
    };
    if (params.id) fetchOrder();
  }, [params.id]);

  if (loading) return <div className="p-10 text-center">Loading Print Label...</div>;
  if (!order) return <div className="p-10 text-center text-red-500">Order not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8 print:p-0 print:bg-white">
      {/* Print Action Bar (Hidden when printing) */}
      <div className="max-w-[210mm] mx-auto mb-6 flex justify-between items-center print:hidden">
        <h1 className="text-xl font-bold">Print Preview</h1>
        <Button onClick={() => window.print()} className="gap-2">
          <Printer className="w-4 h-4" /> Print Label
        </Button>
      </div>

      {/* A4 Sheet Container */}
      <div className="max-w-[210mm] mx-auto bg-white p-[10mm] shadow-lg print:shadow-none print:w-full print:max-w-none">
        
        {/* --- HEADER SECTION --- */}
        <div className="border-b-2 border-black pb-4 mb-4 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-wide">{STORE_INFO.name}</h2>
            <p className="text-sm font-medium mt-1">Forward Shipment</p>
            <p className="text-sm font-bold mt-1">
              Payment: {order.paymentMethod === 'COD' ? 'CASH ON DELIVERY' : 'PRE-PAID'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm">Booking Date</p>
            <p className="font-bold text-lg">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
            <div className="mt-2 border border-black px-2 py-1 inline-block">
              <p className="text-xs font-bold">Order ID</p>
              <p className="font-mono text-xl">{order._id.slice(-6).toUpperCase()}</p>
            </div>
          </div>
        </div>

        {/* --- ADDRESS GRID --- */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          
          {/* SHIPPING ADDRESS (LARGE) */}
          <div className="border-2 border-black p-4">
            <h3 className="text-sm font-bold border-b border-black mb-2 uppercase text-gray-500">Ship To:</h3>
            <p className="text-xl font-bold uppercase mb-1">{order.shippingAddress.shipping_name}</p>
            <p className="text-lg leading-snug">
              {order.shippingAddress.shipping_address_line1}<br />
              {order.shippingAddress.shipping_address_line2 && <>{order.shippingAddress.shipping_address_line2}<br/></>}
              {order.shippingAddress.shipping_city} - {order.shippingAddress.shipping_pincode}
            </p>
            <p className="text-lg font-bold mt-2 uppercase">{order.shippingAddress.shipping_state}, INDIA</p>
            <p className="text-xl font-bold mt-2">Ph: {order.shippingAddress.shipping_phone}</p>
          </div>

          {/* RETURN ADDRESS / SHIP FROM */}
          <div className="border border-gray-300 p-4 text-sm bg-gray-50 print:bg-white">
            <h3 className="text-xs font-bold border-b border-gray-300 mb-2 uppercase text-gray-500">Ship From / Return To:</h3>
            <p className="font-bold uppercase">{STORE_INFO.name}</p>
            <p className="mt-1">
              {STORE_INFO.address}<br />
              {STORE_INFO.address2}<br />
              {STORE_INFO.city} - {STORE_INFO.pincode}
            </p>
            <p className="mt-1 font-bold">{STORE_INFO.state}, INDIA</p>
            <p className="mt-1">Ph: {STORE_INFO.phone}</p>
            <p className="mt-2 text-xs">GST/TIN: {STORE_INFO.gst}</p>
          </div>
        </div>

        {/* --- BILLING DETAILS (Small strip) --- */}
        <div className="mb-6 p-2 border-t border-b border-dashed border-gray-400 text-xs text-gray-600 flex justify-between">
           <span><strong>Billing Name:</strong> {order.billingAddress?.billing_name || order.user?.name}</span>
           <span><strong>Billing City:</strong> {order.billingAddress?.billing_city || order.shippingAddress.shipping_city}</span>
        </div>

        {/* --- ORDER ITEMS TABLE --- */}
        <div className="mb-6">
          <table className="w-full text-sm border-collapse border border-black">
            <thead>
              <tr className="bg-gray-100 print:bg-gray-100">
                <th className="border border-black p-2 text-left">Item Description</th>
                <th className="border border-black p-2 text-center w-24">Size</th>
                <th className="border border-black p-2 text-center w-24">Qty</th>
                <th className="border border-black p-2 text-right w-32">Value (INR)</th>
              </tr>
            </thead>
            <tbody>
              {order.orderItems.map((item: any, index: number) => (
                <tr key={index}>
                  <td className="border border-black p-2">
                    <p className="font-bold">{item.name}</p>
                    <p className="text-xs text-gray-500">SKU: {item.product.slice(-6).toUpperCase()}</p>
                  </td>
                  <td className="border border-black p-2 text-center">{item.size}</td>
                  <td className="border border-black p-2 text-center">{item.quantity}</td>
                  <td className="border border-black p-2 text-right">{(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="border border-black p-2 text-right font-bold">Total Amount:</td>
                <td className="border border-black p-2 text-right font-bold">{order.totalAmount.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* --- FOOTER / DISCLAIMER --- */}
        <div className="text-xs text-gray-500 mt-8 border-t pt-4">
          <p>1. This is a computer-generated invoice/label.</p>
          <p>2. If undelivered, please return to the "Ship From" address mentioned above.</p>
          <p>3. Subject to {STORE_INFO.city} jurisdiction.</p>
        </div>

      </div>
    </div>
  );
}