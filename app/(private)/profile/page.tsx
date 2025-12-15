"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { logout, logoutUser } from "@/redux/slices/authSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const { user } = useSelector((state: RootState) => state.auth);

    const handleLogout = async () => {
        await dispatch(logoutUser());
        dispatch(logout());
        router.push('/login');
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-center">My Profile</h1>

            <Card>
                <CardHeader>
                    <CardTitle>{user.name}</CardTitle>
                    <CardDescription>{user.email}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-secondary rounded-md">
                        <span className="font-medium">Current Streak</span>
                        <span className="font-bold text-lg">{user.currentStreak || 0} days</span>
                    </div>
                     <div className="flex justify-between items-center p-3 bg-secondary rounded-md">
                        <span className="font-medium">Subscription Status</span>
                        <span className="font-bold text-lg capitalize">{user.subscription.status}</span>
                    </div>
                    <Button onClick={handleLogout} variant="destructive" className="w-full">
                        Logout
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}