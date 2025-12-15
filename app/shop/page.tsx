// Path: app/shop/page.tsx
"use client";

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchAllProducts } from '@/redux/slices/productSlice';
import ProductCard from '@/components/shop/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Home, Package } from 'lucide-react';

export default function ShopHomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { allProducts, isLoading, error } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-80 w-full rounded-lg" />
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center p-12 bg-red-50 border border-red-300 rounded-lg">
          <p className="text-red-600 font-semibold text-lg">Error loading products: {error}</p>
        </div>
      );
    }

    if (allProducts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center p-12 bg-gray-50 rounded-lg">
          <Package className="h-12 w-12 text-gray-500 mb-4" />
          <p className="text-gray-700 font-semibold text-lg">No products found in the catalogue.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold mb-8 flex items-center gap-3">
        <Home className="h-7 w-7" />
        All Products
      </h1>
      {renderContent()}
    </div>
  );
}