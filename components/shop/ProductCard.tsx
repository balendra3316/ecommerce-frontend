// Path: components/shop/ProductCard.tsx
"use client";

import * as React from "react"
import Image from "next/image"
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store';
import { updateCartItem } from '@/redux/slices/cartSlice';
import { Card, CardContent, CardFooter, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    sizes: string[];
    image: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const { currentCart } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    // Default values for size/color on quick add. 
    // We default to the first available option.
    const defaultSize = product.sizes.length > 0 ? product.sizes[0] : 'One Size';
    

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

        if (product.stock === 0) {
            toast.error("This product is currently out of stock.");
            return;
        }

        try {
            // Find if this product with same size and colour already exists in cart
            const existingItem = currentCart?.items.find(
                (item) => 
                    item.product === product._id && 
                    item.size === defaultSize 
                    
            );

            // If item exists, increment quantity; otherwise start with 1
            const newQuantity = existingItem ? existingItem.quantity + 1 : 1;

            await dispatch(updateCartItem({
                productId: product._id,
                quantity: newQuantity,
                size: defaultSize,
                
            })).unwrap();
            
            toast.success(`${product.name} (Size: ${defaultSize}) ${existingItem ? 'quantity increased' : 'added to cart'}!`);
            
        } catch (error: any) {
            toast.error(error.message || "Failed to add to cart. Please try again.");
        }
    };

    return (
        <Card className="w-full max-w-xs transition-all hover:shadow-lg">
            <Link href={`/shop/products/${product._id}`} className="block">
                <CardHeader className="p-0">
                    <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
                        <Image
                            src={product.image || 'https://via.placeholder.com/300x300.png?text=No+Image'}
                            alt={product.name}
                            width={300}
                            height={300}
                            className="transition-transform duration-300 hover:scale-105"
                        />
                    </div>
                </CardHeader>
                <CardContent className="pt-4 px-4 pb-0">
                    <CardTitle className="text-lg truncate">{product.name}</CardTitle>
                    <CardDescription className="mt-1 text-sm">{product.category}</CardDescription>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-xl font-bold text-primary">
                            ₹{product.price.toFixed(2)}
                        </span>
                        <span className={`text-sm ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            Stock: {product.stock}
                        </span>
                    </div>
                </CardContent>
            </Link>
            <CardFooter className="p-4 pt-3">
                <Button 
                    className="w-full gap-2"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                >
                    <ShoppingCart className="h-4 w-4" />
                    {product.stock === 0 ? "Out of Stock" : "Quick Add"}
                </Button>
            </CardFooter>
        </Card>
    );
}