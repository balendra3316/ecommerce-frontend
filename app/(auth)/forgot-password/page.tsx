"use client";

import { useState } from "react";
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
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { forgotPassword, resetPassword } from "@/redux/slices/authSlice";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { unwrapResult } from "@reduxjs/toolkit";

// Schemas for each step
const emailSchema = z.object({ email: z.string().email() });
const resetSchema = z.object({
  otp: z.string().min(6),
  password: z.string().min(6),
});

type Step = "email" | "reset";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  //const { toast } = useToast();
  const router = useRouter();
  const { isLoading } = useSelector((state: RootState) => state.auth);

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });
  const resetForm = useForm<z.infer<typeof resetSchema>>({
    resolver: zodResolver(resetSchema),
    defaultValues: { otp: "", password: "" },
  });

  async function onEmailSubmit(values: z.infer<typeof emailSchema>) {
    try {
      await dispatch(forgotPassword(values)).then(unwrapResult);
      toast.success("Success", {
        description: "OTP has been sent to your email.",
      });
      setEmail(values.email);
      setStep("reset");
    } catch (error: any) {
      toast.error("Error", {
        description: error.message || "unexpected error",
      });
    }
  }

  async function onResetSubmit(values: z.infer<typeof resetSchema>) {
    try {
      const payload = { ...values, email };
      await dispatch(resetPassword(payload)).then(unwrapResult);
      toast.success("Success", {
        description: "Password has been reset. You are now logged in.",
      });
      router.push("/dashboard");
    } catch (error: any) {
      toast.error("Error", {
        description: error.message || "An unexpected error occurred.",
      });
    }
  }

  return (
    <Card className="w-full max-w-sm">
      {step === "email" && (
        <>
          <CardHeader>
            <CardTitle>Forgot Password</CardTitle>
            <CardDescription>
              Enter your email to receive a reset OTP.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...emailForm}>
              <form
                onSubmit={emailForm.handleSubmit(onEmailSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={emailForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="user@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Sending..." : "Send OTP"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </>
      )}

      {step === "reset" && (
        <>
          <CardHeader>
            <CardTitle>Reset Password</CardTitle>
            <CardDescription>
              Enter the OTP and your new password.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...resetForm}>
              <form
                onSubmit={resetForm.handleSubmit(onResetSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={resetForm.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>OTP</FormLabel>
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
                <FormField
                  control={resetForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Resetting..." : "Reset Password"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </>
      )}
      <div className="p-6 pt-0 text-center text-sm">
        <Link href="/login" className="underline">
          Back to Login
        </Link>
      </div>
    </Card>
  );
}
