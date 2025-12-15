





// // Path: components/shop/CartSheet.tsx
// "use client";

// import * as React from "react";
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@/redux/store';
// import { fetchCart, updateCartItem } from '@/redux/slices/cartSlice';
// import { SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
// import { Button } from '@/components/ui/button';
// import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'; // <-- Imported Trash2
// import { toast } from 'sonner';

// interface CartItem {
//     product: string; // Product ID
//     name: string;
//     image: string;
//     price: number;
//     quantity: number;
//     size: string;
//     colour?: string;
// }

// interface CartSheetProps {
//     currentCart: { items: CartItem[]; totalPrice: number; } | null;
//     setIsCartOpen: (open: boolean) => void;
// }

// const CartItemRow: React.FC<{ item: CartItem }> = React.memo(({ item }) => {
//     const dispatch = useDispatch<AppDispatch>();
//     const { isLoading: isCartUpdating } = useSelector((state: RootState) => state.cart);
//     const isRemoving = isCartUpdating; // Simple way to lock buttons during update

//     const handleUpdateQuantity = async (newQuantity: number) => {
//         if (newQuantity < 0) return;
        
//         try {
//             await dispatch(updateCartItem({
//                 productId: item.product,
//                 quantity: newQuantity,
//                 size: item.size,
//                 colour: item.colour,
//             })).unwrap();
            
//             if (newQuantity === 0) {
//                  toast.success(`${item.name} removed from cart.`);
//             }
//         } catch (error: any) {
//             toast.error(error.message || "Failed to update quantity.");
//         }
//     };
    
//     // NEW FUNCTION: Handle removal of the entire line item
//     const handleRemoveItem = () => {
//         handleUpdateQuantity(0);
//     };


//     return (
//         <div className="flex items-center space-x-4 border-b py-4">
//             <div className="relative h-16 w-16 flex-shrink-0">
//                 <Image
//                     src={item.image || 'https://via.placeholder.com/64.png'}
//                     alt={item.name}
//                     width={64}
//                     height={64}
//                     className="rounded-md object-cover"
//                 />
//             </div>
//             <div className="flex-1 min-w-0">
//                 <p className="font-medium truncate">{item.name}</p>
//                 <p className="text-xs text-muted-foreground">
//                     {item.size} / {item.colour || 'N/A'}
//                 </p>
//                 <p className="font-semibold text-sm">₹{(item.price * item.quantity).toFixed(2)}</p>
//             </div>
//             <div className="flex items-center space-x-1">
//                 <Button
//                     variant="outline"
//                     size="icon"
//                     className="h-7 w-7"
//                     onClick={() => handleUpdateQuantity(item.quantity - 1)}
//                     disabled={item.quantity === 1 || isRemoving}
//                 >
//                     <Minus className="h-3 w-3" />
//                 </Button>
//                 <span className="text-sm w-5 text-center">{item.quantity}</span>
//                 <Button
//                     variant="outline"
//                     size="icon"
//                     className="h-7 w-7"
//                     onClick={() => handleUpdateQuantity(item.quantity + 1)}
//                     disabled={isRemoving}
//                 >
//                     <Plus className="h-3 w-3" />
//                 </Button>
//             </div>
            
//             {/* NEW: Remove whole product item */}
//             <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-7 w-7 text-red-500 hover:bg-red-50 hover:text-red-600"
//                 onClick={handleRemoveItem}
//                 disabled={isRemoving}
//             >
//                 <Trash2 className="h-4 w-4" />
//             </Button>
//         </div>
//     );
// });
// CartItemRow.displayName = 'CartItemRow';


// const CartSheet: React.FC<CartSheetProps> = ({ currentCart, setIsCartOpen }) => {
//     const router = useRouter();

//     const handleCheckout = () => {
//         setIsCartOpen(false);
//         router.push('/shop/checkout');
//     };

//     if (!currentCart || currentCart.items.length === 0) {
//         return (
//             <SheetContent side="right" className="flex flex-col">
//                 <SheetHeader>
//                     <SheetTitle>Your Cart</SheetTitle>
//                 </SheetHeader>
//                 <div className="flex flex-col items-center justify-center flex-grow space-y-4">
//                     <ShoppingCart className="h-12 w-12 text-gray-400" />
//                     <p className="text-center text-muted-foreground">
//                         Your shopping cart is empty.
//                     </p>
//                     <Button variant="link" onClick={() => router.push('/shop')}>
//                         Continue Shopping
//                     </Button>
//                 </div>
//             </SheetContent>
//         );
//     }

//     return (
//         <SheetContent side="right" className="flex flex-col">
//             <SheetHeader>
//                 <SheetTitle>Your Cart ({currentCart.items.length} Items)</SheetTitle>
//             </SheetHeader>
            
//             <div className="flex-1 overflow-y-auto pr-4">
//                 {currentCart.items.map((item, index) => (
//                     <CartItemRow key={index} item={item} />
//                 ))}
//             </div>

//             <div className="py-4 space-y-4 border-t">
//                 <div className="flex justify-between items-center text-lg font-bold">
//                     <span>Subtotal:</span>
//                     <span>₹{currentCart.totalPrice.toFixed(2)}</span>
//                 </div>
//                 <Button 
//                     className="w-full text-lg"
//                     onClick={handleCheckout}
//                 >
//                     Proceed to Checkout
//                 </Button>
//             </div>
//         </SheetContent>
//     );
// };

// export default CartSheet;












// Path: components/shop/CartSheet.tsx
"use client";

import * as React from "react";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchCart, updateCartItem } from '@/redux/slices/cartSlice';
import { SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'; 
import { toast } from 'sonner';

interface CartItem {
    product: string; // Product ID
    name: string;
    image: string;
    price: number;
    quantity: number;
    size: string;
    // Removed: colour field
}

interface CartSheetProps {
    currentCart: { items: CartItem[]; totalPrice: number; } | null;
    setIsCartOpen: (open: boolean) => void;
}

const CartItemRow: React.FC<{ item: CartItem }> = React.memo(({ item }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isLoading: isCartUpdating } = useSelector((state: RootState) => state.cart);
    const isRemoving = isCartUpdating;

    const handleUpdateQuantity = async (newQuantity: number) => {
        if (newQuantity < 0) return;
        
        try {
            await dispatch(updateCartItem({
                productId: item.product,
                quantity: newQuantity,
                size: item.size,
                // Removed colour from payload
            })).unwrap();
            
            if (newQuantity === 0) {
                 toast.success(`${item.name} removed from cart.`);
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to update quantity.");
        }
    };
    
    // FUNCTION: Handle removal of the entire line item (sends quantity: 0)
    const handleRemoveItem = () => {
        handleUpdateQuantity(0);
    };


    return (
        <div className="flex items-center space-x-4 border-b py-4">
            <div className="relative h-16 w-16 flex-shrink-0">
                <Image
                    src={item.image || 'https://via.placeholder.com/64.png'}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="rounded-md object-cover"
                />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                    Size: {item.size} 
                </p>
                <p className="font-semibold text-sm">₹{(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div className="flex items-center space-x-1">
                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => handleUpdateQuantity(item.quantity - 1)}
                    disabled={item.quantity === 1 || isRemoving}
                >
                    <Minus className="h-3 w-3" />
                </Button>
                <span className="text-sm w-5 text-center">{item.quantity}</span>
                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => handleUpdateQuantity(item.quantity + 1)}
                    disabled={isRemoving}
                >
                    <Plus className="h-3 w-3" />
                </Button>
            </div>
            
            {/* Remove whole product item */}
            <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-red-500 hover:bg-red-50 hover:text-red-600"
                onClick={handleRemoveItem}
                disabled={isRemoving}
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
    );
});
CartItemRow.displayName = 'CartItemRow';


const CartSheet: React.FC<CartSheetProps> = ({ currentCart, setIsCartOpen }) => {
    const router = useRouter();

    const handleCheckout = () => {
        setIsCartOpen(false);
        router.push('/shop/checkout');
    };

    if (!currentCart || currentCart.items.length === 0) {
        return (
            <SheetContent side="right" className="flex flex-col">
                <SheetHeader>
                    <SheetTitle>Your Cart</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col items-center justify-center flex-grow space-y-4">
                    <ShoppingCart className="h-12 w-12 text-gray-400" />
                    <p className="text-center text-muted-foreground">
                        Your shopping cart is empty.
                    </p>
                    <Button variant="link" onClick={() => router.push('/shop')}>
                        Continue Shopping
                    </Button>
                </div>
            </SheetContent>
        );
    }

    return (
        <SheetContent side="right" className="flex flex-col">
            <SheetHeader>
                <SheetTitle>Your Cart ({currentCart.items.reduce((sum, item) => sum + item.quantity, 0)} Items)</SheetTitle>
            </SheetHeader>
            
            <div className="flex-1 overflow-y-auto pr-4">
                {/* Fixed key for uniqueness: now only product ID + size */}
                {currentCart.items.map((item) => (
                    <CartItemRow key={item.product + item.size} item={item} />
                ))}
            </div>

            <div className="py-4 space-y-4 border-t">
                <div className="flex justify-between items-center text-lg font-bold">
                    <span>Subtotal:</span>
                    <span>₹{currentCart.totalPrice.toFixed(2)}</span>
                </div>
                <Button 
                    className="w-full text-lg"
                    onClick={handleCheckout}
                >
                    Proceed to Checkout
                </Button>
            </div>
        </SheetContent>
    );
};

export default CartSheet;