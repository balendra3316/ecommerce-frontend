"use client";

import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { getMe } from "@/redux/slices/authSlice";
import { unwrapResult } from "@reduxjs/toolkit";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // We only try to fetch the user if they are not already authenticated in the state
        if (!isAuthenticated) {
          // .unwrap() will return the successful payload or throw an error
          await dispatch(getMe()).unwrap();
        }
      } catch (error) {
        // If getMe fails (e.g., invalid token), the thunk is rejected
        // and .unwrap() throws an error. We then redirect to login.
        router.push("/login");
      }
    };

    checkAuth();
  }, [dispatch, isAuthenticated, router]);

  // The loading state is now critical. It's set to `true` by getMe.pending
  // and `false` when it's fulfilled or rejected.
  // We show a loader UNTIL the auth check is complete and successful.
  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  // If we're done loading and the user is authenticated, render the real layout
  return (
    <div className="relative flex min-h-screen flex-col">
     
      <main className="flex-1 p-4 md:p-8 pb-20 md:pb-8">{children}</main>
      
    </div>
  );
}