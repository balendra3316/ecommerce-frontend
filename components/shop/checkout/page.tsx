// // Path: app/shop/checkout/page.tsx
// "use client";

// import React, { useEffect, useState, useMemo } from 'react';
// import { useRouter } from 'next/navigation';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@/redux/store';
// import { fetchCart } from '@/redux/slices/cartSlice';
// import { createPaymentOrder, placeCODOrder, clearOrderState } from '@/redux/slices/orderSlice';
// import { fetchAddresses } from '@/redux/slices/addressSlice';
// import { toast } from 'sonner';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
// import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
// import { Label } from '@/components/ui/label';
// import { Loader2, ShoppingCart, Truck, CreditCard, Home, CheckSquare, Plus, Edit, Trash2 } from 'lucide-react';
// import AddressManager from '@/components/shop/AddressManager'; 
// import OrderSummaryCard from '@/components/shop/OrderSummaryCard'; 
// import * as z from 'zod';
// import { useForm, Controller } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { Checkbox } from '@/components/ui/checkbox'; 
// import { Input } from '@/components/ui/input';
// import { Separator } from '@/components/ui/separator';


// // --- Temporary Component Imports (Will be created next) ---
// // Since we don't have Checkbox and RadioGroup UI components, assuming they exist.
// // Assuming your radix-based Checkbox is installed/available. 
// // Assuming a Separator component exists (e.g., from shadcn/ui).
// // Assuming a Select component for state selection (e.g., from shadcn/ui).


// // Define payment schema
// const paymentSchema = z.object({
//   paymentMethod: z.enum(["online", "cod"], {
//     required_error: "Please select a payment method.",
//   }),
//   shippingAddressId: z.string({
//     required_error: "Please select a shipping address.",
//   }),
//   isBillingSame: z.boolean().default(true),
//   // Billing Address fields are required only if isBillingSame is false
//   billingName: z.string().optional(),
//   billingAddressLine1: z.string().optional(),
//   billingAddressLine2: z.string().optional(),
//   billingCity: z.string().optional(),
//   billingState: z.string().optional(),
//   billingPincode: z.string().optional(),
//   billingPhone: z.string().optional(),
//   billingEmail: z.string().optional(),
// });

// type PaymentFormValues = z.infer<typeof paymentSchema>;

// const initialBillingValues = {
//   billingName: '',
//   billingAddressLine1: '',
//   billingAddressLine2: '',
//   billingCity: '',
//   billingState: '',
//   billingPincode: '',
//   billingPhone: '',
//   billingEmail: '',
// };


// export default function CheckoutPage() {
//   const dispatch = useDispatch<AppDispatch>();
//   const router = useRouter();
//   const { currentCart, isLoading: isCartLoading } = useSelector((state: RootState) => state.cart);
//   const { addresses, isLoading: isAddressLoading } = useSelector((state: RootState) => state.address);
//   const { isLoading: isOrderProcessing, razorpayDetails, currentOrder } = useSelector((state: RootState) => state.order);
//   const { user } = useSelector((state: RootState) => state.auth);


//   const form = useForm<PaymentFormValues>({
//     resolver: zodResolver(paymentSchema),
//     defaultValues: {
//       paymentMethod: undefined,
//       shippingAddressId: '',
//       isBillingSame: true,
//       ...initialBillingValues
//     },
//   });

//   const { watch, setValue, getValues, formState: { errors } } = form;
//   const watchedFields = watch(['shippingAddressId', 'isBillingSame']);
//   const isBillingSame = watchedFields[1];


//   // --- Data Fetching ---
//   useEffect(() => {
//     dispatch(clearOrderState()); // Clear any previous order success state
//     dispatch(fetchCart());
//     dispatch(fetchAddresses());
    
//     // Check if cart is empty after initial fetch (if needed for redirection)
//   }, [dispatch]);
  
//   // Redirect to success page if order is placed
//  useEffect(() => {
//         if (currentOrder) { // FIX 2: Check only if currentOrder exists
//             // Redirect using the order ID from the successful payload
//             router.push(`/shop/payment-success?orderId=${currentOrder._id}`);
//             // Clear order details after redirection to prevent re-triggering on future visits
//             dispatch(clearOrderState()); 
//         }
//     }, [currentOrder, router, dispatch]);

//   // Handle Razorpay checkout trigger
//   useEffect(() => {
//     if (razorpayDetails && user) {
//         // This is where Razorpay populates the payment window
//         handleRazorpayCheckout(razorpayDetails);
//     }
//   }, [razorpayDetails, user]);


//   // Derived State
//   const selectedShippingAddress = addresses.find(a => a._id === watchedFields[0]);
//   const cartTotal = currentCart?.totalPrice || 0;
//   const isCheckoutDisabled = isCartLoading || isAddressLoading || isOrderProcessing || !currentCart || cartTotal === 0 || !watchedFields[0];

//   if (isCartLoading || isAddressLoading) {
//     return <div className="p-12 text-center text-lg"><Loader2 className="animate-spin inline-block mr-2" /> Loading Checkout...</div>;
//   }

//   if (!currentCart || cartTotal === 0) {
//     return (
//         <div className="container mx-auto py-12 text-center">
//             <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
//             <Button onClick={() => router.push('/shop')}>Continue Shopping</Button>
//         </div>
//     );
//   }

//   // --- Payment Handlers ---

//   const prepareOrderData = (formValues: PaymentFormValues) => {
//     const shippingAddress = addresses.find(a => a._id === formValues.shippingAddressId);
    
//     if (!shippingAddress) {
//         throw new Error("Shipping address not selected or invalid.");
//     }

//     const billingAddress = formValues.isBillingSame
//         ? shippingAddress
//         : {
//             name: formValues.billingName,
//             address_line1: formValues.billingAddressLine1,
//             address_line2: formValues.billingAddressLine2,
//             city: formValues.billingCity,
//             state: formValues.billingState,
//             pincode: formValues.billingPincode,
//             phone: formValues.billingPhone,
//             email: formValues.billingEmail || shippingAddress.email, // Default to shipping email if billing not provided
//         };

//     return {
//       orderItems: currentCart!.items, // Non-null assert based on check above
//       totalAmount: cartTotal,
//       shippingAddress: {
//         shipping_name: shippingAddress.name,
//         shipping_address_line1: shippingAddress.address_line1,
//         shipping_address_line2: shippingAddress.address_line2,
//         shipping_city: shippingAddress.city,
//         shipping_state: shippingAddress.state,
//         shipping_pincode: shippingAddress.pincode,
//         shipping_phone: shippingAddress.phone,
//         shipping_email: shippingAddress.email,
//       },
//       billingAddress: {
//         billing_name: billingAddress.name,
//         billing_address_line1: billingAddress.address_line1,
//         billing_address_line2: billingAddress.address_line2,
//         billing_city: billingAddress.city,
//         billing_state: billingAddress.state,
//         billing_pincode: billingAddress.pincode,
//         billing_phone: billingAddress.phone,
//         billing_email: billingAddress.email,
//       },
//     };
//   };

//   const handleRazorpayCheckout = (details: any) => {
//     if (!user) {
//         toast.error("User session lost. Please log in again.");
//         router.push('/login');
//         return;
//     }
    
//     const options = {
//         key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Use your public key
//         amount: details.amount, // amount in paisa
//         currency: details.currency,
//         name: "ACD Shop",
//         description: `Order # ${details.orderId}`,
//         order_id: details.orderId,
//         handler: async function (response: any) {
//             // This is called on successful payment from Razorpay's side
//             const finalOrderData = getValues();
//             const orderPayload = prepareOrderData(finalOrderData);
            
//             try {
//                 await dispatch(razorpayPaymentSuccess({
//                     razorpay_order_id: response.razorpay_order_id,
//                     razorpay_payment_id: response.razorpay_payment_id,
//                     razorpay_signature: response.razorpay_signature,
//                     // Pass the complete order payload snapshot to the server for final processing and verification
//                     orderData: orderPayload, 
//                 })).unwrap();
                
//                 // Redirection handled by useEffect(currentOrder)
//             } catch (error) {
//                 toast.error("Order Failed", {
//                     description: "Payment verified but server failed to finalize order. Contact support.",
//                 });
//             }
//         },
//         prefill: {
//             name: user.name,
//             email: user.email,
//             contact: selectedShippingAddress?.phone || user.phone, // Assuming phone exists on user or address
//         },
//         theme: {
//             color: "#16a34a" // Green color
//         }
//     };

//     const rzp1 = new (window as any).Razorpay(options);
//     rzp1.on('payment.failed', function (response: any) {
//         toast.error("Payment failed", {
//             description: response.error.description,
//         });
//     });
//     rzp1.open();
//   };

//   const onSubmit = async (values: PaymentFormValues) => {
//     try {
//       const orderPayload = prepareOrderData(values);

//       if (values.paymentMethod === 'cod') {
//         await dispatch(placeCODOrder(orderPayload)).unwrap();
//         // Redirection handled by useEffect(currentOrder)
        
//       } else if (values.paymentMethod === 'online') {
//         // 1. Create Razorpay Order on Backend
//         await dispatch(createPaymentOrder(orderPayload)).unwrap();
//         // 2. The useEffect hook will now trigger handleRazorpayCheckout
//       }
//     } catch (error: any) {
//         // Error from prepareOrderData or thunk rejection
//         toast.error("Order Preparation Failed", { description: error.message || "Please check your cart and addresses." });
//     }
//   };


//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-extrabold mb-6 flex items-center gap-3">
//         <CreditCard className="h-6 w-6" />
//         Checkout
//       </h1>
      
//       <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
        
//         {/* Left Column: Address Selection & Management */}
//         <div className="lg:col-span-2 space-y-6">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-xl"><Truck /> 1. Shipping Address</CardTitle>
//               <CardDescription>Select a saved address or manage your addresses.</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {addresses.length === 0 ? (
//                 <p className="text-orange-500">No saved addresses found. Please add one below.</p>
//               ) : (
//                 <Controller
//                   name="shippingAddressId"
//                   control={form.control}
//                   render={({ field }) => (
//                     <RadioGroup 
//                       value={field.value} 
//                       onValueChange={field.onChange} 
//                       className="space-y-4"
//                     >
//                       {addresses.map((address) => (
//                         <div key={address._id} className="border rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800">
//                           <Label htmlFor={address._id} className="flex flex-col space-y-1">
//                             <span className="font-semibold">{address.name} ({address.pincode})</span>
//                             <span className="text-sm text-muted-foreground">
//                               {address.address_line1}, {address.city}, {address.state} - {address.phone}
//                             </span>
//                           </Label>
//                           <RadioGroupItem value={address._id} id={address._id} className="ml-4" />
//                         </div>
//                       ))}
//                     </RadioGroup>
//                   )}
//                 />
//               )}
//               {errors.shippingAddressId && <p className="text-destructive text-sm mt-2">{errors.shippingAddressId.message}</p>}
//             </CardContent>
//             <CardFooter>
//                 <AddressManager /> {/* Component to add/edit/delete addresses (to be created) */}
//             </CardFooter>
//           </Card>
          
//           {/* Billing Address */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-xl"><Home /> 2. Billing Address</CardTitle>
//               <CardDescription>Specify your billing address for tax and records.</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="flex items-center space-x-2">
//                 <Controller
//                   name="isBillingSame"
//                   control={form.control}
//                   render={({ field }) => (
//                     <Checkbox
//                       id="isBillingSame"
//                       checked={field.value}
//                       onCheckedChange={field.onChange}
//                       className="data-[state=checked]:bg-primary"
//                     />
//                   )}
//                 />
//                 <Label htmlFor="isBillingSame" className="font-medium">Same as Shipping Address</Label>
//               </div>

//               {!isBillingSame && (
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
//                   {/* Fields for custom billing address */}
//                   <Controller
//                       name="billingName"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="Full Name" {...field} value={field.value || ''} />}
//                   />
//                   <Controller
//                       name="billingAddressLine1"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="Address Line 1" {...field} value={field.value || ''} />}
//                   />
//                   <Controller
//                       name="billingCity"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="City" {...field} value={field.value || ''} />}
//                   />
//                   {/* State selection could use a proper Select UI here */}
//                   <Controller
//                       name="billingState"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="State" {...field} value={field.value || ''} />}
//                   />
//                   <Controller
//                       name="billingPincode"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="Pincode" {...field} value={field.value || ''} />}
//                   />
//                   <Controller
//                       name="billingPhone"
//                       control={form.control}
//                       rules={{ required: !isBillingSame }}
//                       render={({ field }) => <Input placeholder="Mobile Number" {...field} value={field.value || ''} />}
//                   />
//                    <Controller
//                       name="billingEmail"
//                       control={form.control}
//                       render={({ field }) => <Input placeholder="Email (Optional)" {...field} value={field.value || ''} />}
//                   />
//                 </div>
//               )}
//             </CardContent>
//           </Card>
          
//           {/* Payment Method Selection */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-xl"><CreditCard /> 3. Payment Method</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <Controller
//                 name="paymentMethod"
//                 control={form.control}
//                 render={({ field }) => (
//                   <RadioGroup 
//                     value={field.value} 
//                     onValueChange={field.onChange} 
//                     className="space-y-4"
//                   >
//                     <div className="flex items-center space-x-3 border p-3 rounded-lg">
//                       <RadioGroupItem value="online" id="online" />
//                       <Label htmlFor="online" className="font-medium">Pay Online (Razorpay)</Label>
//                     </div>
//                     <div className="flex items-center space-x-3 border p-3 rounded-lg">
//                       <RadioGroupItem value="cod" id="cod" />
//                       <Label htmlFor="cod" className="font-medium">Cash on Delivery (COD)</Label>
//                     </div>
//                   </RadioGroup>
//                 )}
//               />
//               {errors.paymentMethod && <p className="text-destructive text-sm mt-2">{errors.paymentMethod.message}</p>}
//             </CardContent>
//           </Card>

//         </div>
        
//         {/* Right Column: Order Summary */}
//         <div className="lg:col-span-1 space-y-6">
//           <OrderSummaryCard cart={currentCart!} total={cartTotal} /> {/* Component to display items/total (to be created) */}
          
//           <Button 
//             type="submit" 
//             className="w-full h-12 text-lg"
//             disabled={isCheckoutDisabled || isOrderProcessing}
//           >
//             {isOrderProcessing ? (
//                 <Loader2 className="animate-spin h-5 w-5 mr-2" />
//             ) : (
//                 <>
//                     {watch('paymentMethod') === 'cod' ? 'Place COD Order' : 'Proceed to Payment'}
//                 </>
//             )}
//           </Button>
          
//           {isCheckoutDisabled && (
//               <p className="text-sm text-red-500 text-center">Please select a shipping address.</p>
//           )}

//         </div>
        
//       </form>
//       {/* Script for Razorpay - Must be loaded before initialization */}
//       <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
//     </div>
//   );
// }