"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { verifyRegistrationOtp } from "@/redux/slices/authSlice";
import { useRouter, useSearchParams } from "next/navigation";
//import { useToast } from "@/components/ui/use-toast";
import { toast } from "sonner"
import { unwrapResult } from "@reduxjs/toolkit";
import { Suspense } from "react";
import { Description } from "@radix-ui/react-alert-dialog";

const formSchema = z.object({
  otp: z.string().min(6, { message: "Your one-time password must be 6 characters." }),
});

function VerifyOtpForm() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email");
    //const { toast } = useToast();
    const { isLoading } = useSelector((state: RootState) => state.auth);
  
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: { otp: "" },
    });
  
    async function onSubmit(values: z.infer<typeof formSchema>) {
        if (!email) {
          //  toast({ title: "Error", description: "Email not found. Please register again.", variant: "destructive"});
            toast.success("Error", {description:"Email not found. Please register again."})
            router.push('/register');
            return;
        }

      try {
        const resultAction = await dispatch(verifyRegistrationOtp({ ...values, email }));
        unwrapResult(resultAction);
        
       // toast({ title: "Verification Successful", description: "You are now logged in." });
       toast.success("Verification Successful", {
      description: "You are now logged in.",
    });
        router.push("/dashboard");
  
      } catch (error: any) {
       
       toast.error("Verification Failed", {
      description: error.message || "An unexpected error occurred.",
    });
      }
    }
  
    return (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Verify Your Account</CardTitle>
          <CardDescription>
            Enter the 6-digit code sent to <strong>{email}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>One-Time Password</FormLabel>
                    <FormControl>
                      <InputOTP maxLength={6} {...field}>
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    );
}

// Wrap with Suspense for useSearchParams
export default function VerifyOtpPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VerifyOtpForm />
        </Suspense>
    );
}