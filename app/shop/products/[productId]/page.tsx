// // Path: app/shop/products/[productId]/page.tsx
// "use client";

// import { useEffect, useState, useMemo } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@/redux/store';
// import { fetchProductDetails } from '@/redux/slices/productSlice';
// import { updateCartItem } from '@/redux/slices/cartSlice';
// import { notFound, useParams, useRouter } from 'next/navigation';
// import Image from 'next/image';
// import { toast } from 'sonner';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Skeleton } from '@/components/ui/skeleton';
// import { ShoppingCart, Package, XCircle, Plus, Minus } from 'lucide-react';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';



// export default function ProductDetailPage() {
//   const router = useRouter()

//   const params = useParams(); 
//   const productId = params.productId as string;
//   const dispatch = useDispatch<AppDispatch>();
//   ;
//   const { isAuthenticated } = useSelector((state: RootState) => state.auth);
//   const { selectedProduct, isLoading, error } = useSelector((state: RootState) => state.product);

//   const [selectedSize, setSelectedSize] = useState<string>('');
//   const [selectedColour, setSelectedColour] = useState<string>('');
//   const [quantity, setQuantity] = useState(1);

//   // Use a local state to track if we've attempted a fetch yet.
//   const [hasFetched, setHasFetched] = useState(false);

//   useEffect(() => {
//     if (productId) {
//       dispatch(fetchProductDetails(productId)).then(() => {
//         setHasFetched(true); // Mark as fetched regardless of success/failure
//       });
//     }
//   }, [dispatch, productId]);

//   useEffect(() => {
//     if (selectedProduct) {
//       // Set default selected options to the first available values
//       if (selectedProduct.sizes.length > 0) {
//         setSelectedSize(selectedProduct.sizes[0]);
//       }
//       if (selectedProduct.colour) {
//         setSelectedColour(selectedProduct.colour);
//       }
//     }
//   }, [selectedProduct]);

//   const isAddToCartDisabled = useMemo(() => {
//     return (
//       !selectedProduct ||
//       isLoading ||
//       selectedProduct.stock === 0 ||
//       quantity <= 0 ||
//       !selectedSize
//     );
//   }, [selectedProduct, isLoading, quantity, selectedSize]);


//   // --- RENDERING LOGIC FIXES ---

//   // 1. Show skeleton ONLY when loading or on first mount before data arrives
//   if (isLoading || !hasFetched) {
//     return (
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid md:grid-cols-2 gap-8">
//           <Skeleton className="h-[500px] w-full" />
//           <div className="space-y-4">
//             <Skeleton className="h-10 w-3/4" />
//             <Skeleton className="h-6 w-1/2" />
//             <Skeleton className="h-4 w-full" />
//             <Skeleton className="h-4 w-full" />
//             <Skeleton className="h-12 w-full mt-8" />
//           </div>
//         </div>
//       </div>
//     );
//   }
  
//   // 2. Handle API Errors (e.g., 500 server error)
//   if (error) {
//     return (
//       <div className="container mx-auto px-4 py-12 text-center">
//         <XCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
//         <h1 className="text-3xl font-bold text-red-600">API Error</h1>
//         <p className="mt-2 text-lg text-muted-foreground">{error}</p>
//       </div>
//     );
//   }

//   // 3. Handle Product Not Found (404-like scenario)
//   if (!selectedProduct && hasFetched && !error) {
//       return (
//         <div className="container mx-auto px-4 py-12 text-center">
//             <Package className="h-12 w-12 text-gray-500 mx-auto mb-4" />
//             <h1 className="text-3xl font-bold">Product Not Found</h1>
//             <p className="mt-2 text-lg text-muted-foreground">The item with ID {productId} does not exist in our catalog.</p>
//         </div>
//       );
//   }
  
//   // Now we are guaranteed to have selectedProduct data to render
  
//   const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const newQuantity = parseInt(event.target.value);
//     if (newQuantity > 0 && newQuantity <= selectedProduct!.stock) {
//       setQuantity(newQuantity);
//     } else if (newQuantity > selectedProduct!.stock) {
//       toast.warning(`Maximum available stock is ${selectedProduct!.stock}.`);
//       setQuantity(selectedProduct!.stock);
//     } else {
//       setQuantity(1);
//     }
//   };

//   const handleIncrement = () => {
//     if (quantity < selectedProduct!.stock) {
//       setQuantity(q => q + 1);
//     }
//   };

//   const handleDecrement = () => {
//     if (quantity > 1) {
//       setQuantity(q => q - 1);
//     }
//   };

//   const handleAddToCart = async () => {
//     if (!isAuthenticated) {
//       toast.info("Please log in to add items to your cart.", {
//         action: {
//           label: 'Login',
//           onClick: () => router.push('/login'),
//         },
//       });
//       return;
//     }

//     try {
//       await dispatch(updateCartItem({
//         productId: selectedProduct!._id,
//         quantity,
//         size: selectedSize,
//         colour: selectedColour,
//       })).unwrap();
      
//       toast.success(`${quantity} x ${selectedProduct!.name} added to cart!`);
//     } catch (err: any) {
//       toast.error(err.message || "Failed to add to cart. Please try again.");
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-12">
//       <Card>
//         <CardContent className="p-8">
//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Left Column: Image */}
//             <div className="relative h-[500px] w-full overflow-hidden rounded-lg">
//               <Image
//                 src={selectedProduct!.image || 'https://via.placeholder.com/500x500.png?text=Product+Image'}
//                 alt={selectedProduct!.name}
//                 layout="fill"
//                 objectFit="cover"
//                 priority
//               />
//             </div>
            
//             {/* Right Column: Details and Controls */}
//             <div className="space-y-6">
//               <h1 className="text-4xl font-extrabold">{selectedProduct!.name}</h1>
//               <p className="text-xl font-semibold text-primary">₹{selectedProduct!.price.toFixed(2)}</p>
              
//               <p className="text-muted-foreground">{selectedProduct!.description}</p>
              
//               <div className="space-y-4">
//                 {/* Size Selection */}
//                 <div className="grid gap-2">
//                     <Label htmlFor="size">Size</Label>
//                     <Select onValueChange={setSelectedSize} value={selectedSize} disabled={selectedProduct!.sizes.length === 0}>
//                         <SelectTrigger id="size">
//                             <SelectValue placeholder="Select size" />
//                         </SelectTrigger>
//                         <SelectContent>
//                             {selectedProduct!.sizes.map(size => (
//                                 <SelectItem key={size} value={size}>{size}</SelectItem>
//                             ))}
//                         </SelectContent>
//                     </Select>
//                 </div>

//                 {/* Color Display/Selection (Basic) */}
//                 {selectedProduct!.colour && (
//                     <div className="grid gap-2">
//                         <Label>Color</Label>
//                         <div className="flex items-center space-x-2">
//                              <div 
//                                 className="h-6 w-6 rounded-full border"
//                                 style={{ backgroundColor: selectedProduct!.colour.toLowerCase().includes('blue') ? 'blue' : selectedProduct!.colour.toLowerCase().includes('red') ? 'red' : selectedProduct!.colour }}
//                              />
//                             <span className="text-sm">{selectedProduct!.colour}</span>
//                         </div>
//                     </div>
//                 )}

//                 {/* Quantity Selector */}
//                 <div className="grid gap-2">
//                     <Label htmlFor="quantity">Quantity (Max: {selectedProduct!.stock})</Label>
//                     <div className="flex items-center space-x-2">
//                         <Button
//                             variant="outline"
//                             size="icon"
//                             onClick={handleDecrement}
//                             disabled={quantity <= 1}
//                         >
//                             <Minus className="h-4 w-4" />
//                         </Button>
//                         <Input
//                             id="quantity"
//                             type="number"
//                             value={quantity}
//                             onChange={handleQuantityChange}
//                             className="w-16 text-center"
//                             min="1"
//                             max={selectedProduct!.stock}
//                         />
//                         <Button
//                             variant="outline"
//                             size="icon"
//                             onClick={handleIncrement}
//                             disabled={quantity >= selectedProduct!.stock || selectedProduct!.stock === 0}
//                         >
//                             <Plus className="h-4 w-4" />
//                         </Button>
//                     </div>
//                 </div>
//               </div>

//               <Button 
//                 className="w-full text-lg mt-6 gap-2"
//                 onClick={handleAddToCart}
//                 disabled={isAddToCartDisabled}
//               >
//                 <ShoppingCart className="h-5 w-5" />
//                 {selectedProduct!.stock === 0 ? "Out of Stock" : "Add to Cart"}
//               </Button>

//               <div className="text-sm text-muted-foreground pt-4">
//                 <p>Category: <span className="font-medium text-foreground">{selectedProduct!.category}</span></p>
//               </div>

//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }












// Path: app/shop/products/[productId]/page.tsx
"use client";

import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchProductDetails } from '@/redux/slices/productSlice';
import { updateCartItem } from '@/redux/slices/cartSlice';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart, Minus, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


export default function ProductDetailPage() { 
  const params = useParams(); 
  const productId = params.productId as string; 

  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { selectedProduct, isLoading, error } = useSelector((state: RootState) => state.product);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductDetails(productId));
    }
  }, [dispatch, productId]);

  useEffect(() => {
    if (selectedProduct) {
      // Set default selected option to the first available size
      if (selectedProduct.sizes.length > 0) {
        setSelectedSize(selectedProduct.sizes[0]);
      }
    }
  }, [selectedProduct]);

  const isAddToCartDisabled = useMemo(() => {
    return (
      !selectedProduct ||
      isLoading ||
      selectedProduct.stock === 0 ||
      quantity <= 0 ||
      !selectedSize
    );
  }, [selectedProduct, isLoading, quantity, selectedSize]);


  if (error) {
    return (
        <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-3xl font-bold text-red-600">Error: {error}</h1>
        </div>
    )
  }

  if (isLoading || !selectedProduct) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-[500px] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-full mt-8" />
          </div>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(event.target.value);
    if (newQuantity > 0 && newQuantity <= selectedProduct.stock) {
      setQuantity(newQuantity);
    } else if (newQuantity > selectedProduct.stock) {
      toast.warning(`Maximum available stock is ${selectedProduct.stock}.`);
      setQuantity(selectedProduct.stock);
    } else {
      setQuantity(1);
    }
  };

  const handleIncrement = () => {
    if (quantity < selectedProduct.stock) {
      setQuantity(q => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info("Please log in to add items to your cart.", {
        action: {
          label: 'Login',
          onClick: () => router.push('/login'),
        },
      });
      return;
    }

    try {
      await dispatch(updateCartItem({
        productId: selectedProduct._id,
        quantity,
        size: selectedSize,
      })).unwrap();
      
      toast.success(`${quantity} x ${selectedProduct.name} added to cart!`);
    } catch (err: any) {
      toast.error(err.message || "Failed to add to cart. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Card>
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column: Image */}
            <div className="relative h-[500px] w-full overflow-hidden rounded-lg">
              <Image
                src={selectedProduct.image || 'https://via.placeholder.com/500x500.png?text=Product+Image'}
                alt={selectedProduct.name}
                layout="fill"
                objectFit="cover"
                priority
              />
            </div>
            
            {/* Right Column: Details and Controls */}
            <div className="space-y-6">
              <h1 className="text-4xl font-extrabold">{selectedProduct.name}</h1>
              <p className="text-xl font-semibold text-primary">₹{selectedProduct.price.toFixed(2)}</p>
              
              <p className="text-muted-foreground">{selectedProduct.description}</p>
              
              <div className="space-y-4">
                {/* Size Selection */}
                <div className="grid gap-2">
                    <Label htmlFor="size">Size</Label>
                    <Select onValueChange={setSelectedSize} value={selectedSize} disabled={selectedProduct.sizes.length === 0}>
                        <SelectTrigger id="size">
                            <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                            {selectedProduct.sizes.map(size => (
                                <SelectItem key={size} value={size}>{size}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Quantity Selector */}
                <div className="grid gap-2">
                    <Label htmlFor="quantity">Quantity (Max: {selectedProduct.stock})</Label>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleDecrement}
                            disabled={quantity <= 1}
                        >
                            <Minus className="h-4 w-4" />
                        </Button>
                        <Input
                            id="quantity"
                            type="number"
                            value={quantity}
                            onChange={handleQuantityChange}
                            className="w-16 text-center"
                            min="1"
                            max={selectedProduct.stock}
                        />
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleIncrement}
                            disabled={quantity >= selectedProduct.stock || selectedProduct.stock === 0}
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              </div>

              <Button 
                className="w-full text-lg mt-6 gap-2"
                onClick={handleAddToCart}
                disabled={isAddToCartDisabled}
              >
                <ShoppingCart className="h-5 w-5" />
                {selectedProduct.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </Button>

              <div className="text-sm text-muted-foreground pt-4">
                <p>Category: <span className="font-medium text-foreground">{selectedProduct.category}</span></p>
              </div>

            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}