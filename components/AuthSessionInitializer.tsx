// Path: components/AuthSessionInitializer.tsx
"use client";

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { getMe } from '@/redux/slices/authSlice';

/**
 * Component responsible for initializing the user session by calling the 'getMe' API 
 * immediately when the application loads/reloads (inside ReduxProvider).
 */
export default function AuthSessionInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Only fetch once on initial mount to avoid infinite loops
    // If getMe fails, we don't retry automatically
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      dispatch(getMe());
    }
  }, [dispatch]);

  // We render children immediately, allowing pages to show a loading state if needed.
  // In a stricter app, you might hide children until isLoading is false.
  return <>{children}</>;
}