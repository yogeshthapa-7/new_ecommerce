"use client";

interface ForgetPasswordProps {
  onBack: () => void;
}
import { zodResolver } from "@hookform/resolvers/zod";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import {
  ForgetPasswordDto,
  ForgetPasswordFields,
} from "@lapsi/shared/models/auth/forget-password";
import { Form } from "@lapsi/ui/blocks/form/form";
import { Card, CardContent } from "@lapsi/ui/components/card";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
export default function ForgetPassword({ onBack }: ForgetPasswordProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { useCreate } = useApiService("/users/ForgetPassword");
  const form = useForm<ForgetPasswordDto>({
    resolver: zodResolver(ForgetPasswordFields),
    defaultValues: {
      username: "",
    },
    mode: "onChange",
  });
  const process = useCreate<ForgetPasswordDto>({
    form: form,
    onSuccess: () => {
      setIsSubmitted(true);
    },
  });
  const onSubmit = (data: ForgetPasswordDto) => {
    process.mutate(data);
  };
  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-screen px-4 mx-auto">
        <Card className="bg-transparent w-full max-w-md shadow-none border-none">
          <CardContent className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Password Change Link Sent!
            </h2>
            <p className="text-gray-600 mb-6">
              We’ve sent a password change link to your email. Please check your
              inbox and follow the instructions to reset your password.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
              }}
              type="button"
              className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-md font-medium shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </button>
            <p className="text-sm text-gray-500">
              Didn’t receive the email? Check your spam folder or request a new
              link.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 md:p-10 bg-white w-full sm:w-full md:w-1/2 mx-auto">
      <div className="w-full max-w-sm">
        <h2 className="text-2xl font-bold  text-center text-black mb-2">
          Forget Password
        </h2>
        <p className="text-gray-600 text-sm text-center mb-5">
          Enter your email address below and we'll send you a link to reset your
          password.
        </p>
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                {...form.register("username")}
                type="text"
                className="block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                placeholder="Enter your UserName"
              />
              {form.formState.errors.username && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.username.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-md p-2 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Send Reset Link
            </button>
            <button
              onClick={onBack}
              type="button"
              className="text-sm text-blue-600 hover:text-blue-500 font-medium transition-colors block mx-auto"
            >
              Back to Login
            </button>
          </form>
        </Form>
      </div>
    </div>
  );
}
