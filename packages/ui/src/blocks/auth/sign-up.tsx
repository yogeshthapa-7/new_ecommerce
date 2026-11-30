"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpDto, SignUpObject } from "@lapsi/shared/models/auth/sign-up";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@lapsi/ui/components/alert";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@lapsi/ui/components/input-otp";
import { Label } from "@lapsi/ui/components/label";
import { cn } from "@lapsi/ui/lib/utils";
import { AlertCircle, GalleryVerticalEnd } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

export function SignUpForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(true);
  const router = useRouter();
  const [error, setError] = useState("");
  const users = process.env.NEXT_PUBLIC_API_URL;
  console.log("Users API URL:", users);
  const form = useForm<SignUpDto>({
    resolver: zodResolver(SignUpDto),
    defaultValues: SignUpObject(),
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const onOTPComplete = () => {
    router.push("/vendor");
  };
  const sendOtp = (data: SignUpDto) => {
    fetch(`${users}/Users/SignUpWithMobile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (response.ok) {
          router.push("/vendor");
          setError("");
          return response.json();
        } else {
          throw new Error("Failed to send OTP");
        }
      })
      .then(() => {
        setStep(2);
      })
      .catch((error) => {
        setError(error.message);
      });
  };
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(sendOtp)}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">Kalankash</span>
            </a>
            <h1 className="text-xl font-bold">Create Your Kalankash Account</h1>
          </div>
          {error && (
            <Alert
              variant="destructive"
              className="bg-red-50 border border-red-400"
            >
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {step === 1 && (
            <>
              <div className="grid gap-4">
                <div className="grid gap-3">
                  {/* <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    {...form.register("firstName")}
                  /> */}

                  <Label htmlFor="fullName">Full Name</Label>
                  <Controller
                    name="fullName"
                    control={control}
                    rules={{ required: "Full Name is required" }}
                    render={({ field }) => (
                      <Input
                        type="text"
                        placeholder="John Doe"
                        {...field}
                        id="fullName"
                        className={errors.fullName ? "border-red-500" : ""}
                      />
                    )}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm ">
                      {errors.fullName.message}
                    </p>
                  )}

                  {email ? (
                    <>
                      <Label htmlFor="userName">Number</Label>
                      <Controller
                        name="userName"
                        control={control}
                        rules={{ required: "User Name is required" }}
                        render={({ field }) => (
                          <Input
                            type="tel"
                            placeholder="Enter your Number"
                            {...field}
                            id="username"
                            className={errors.userName ? "border-red-500" : ""}
                          />
                        )}
                      />
                      {errors.userName && (
                        <p className="text-red-500 text-sm ">
                          {errors.userName.message}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <Label htmlFor="userName">Email</Label>
                      <Controller
                        name="userName"
                        control={control}
                        rules={{ required: "User Name is required" }}
                        render={({ field }) => (
                          <Input
                            type="tel"
                            placeholder="Enter your Email"
                            {...field}
                            id="username"
                            className={errors.userName ? "border-red-500" : ""}
                          />
                        )}
                      />
                    </>
                  )}

                  <Label htmlFor="password">Password</Label>
                  <Controller
                    name="password"
                    control={control}
                    rules={{ required: "Password is required" }}
                    render={({ field }) => (
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                        id="password"
                        className={errors.password ? "border-red-500" : ""}
                      />
                    )}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm ">
                      {errors.password.message}
                    </p>
                  )}
                </div>
                <Button type="submit" className="w-full">
                  Continue
                </Button>

                <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                  By clicking continue, you agree to our{" "}
                  <a href="#">Terms of Service</a> and{" "}
                  <a href="#">Privacy Policy</a>.
                </div>
              </div>

              <div>
                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                  <span className="bg-background px-2 text-muted-foreground relative z-1">
                    Or
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 pt-1"
                  onClick={() => setEmail(!email)}
                >
                  {email
                    ? "Or Sign Up With Email "
                    : "Use Mobile number Instead"}
                </Button>
              </div>

              <div className="text-center text-sm">
                Already have an account?{" "}
                <a href="/auth/login2" className="underline underline-offset-4">
                  Login
                </a>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="flex flex-col items-center gap-4">
              <div className="text-center text-sm">
                Enter the 6-digit OTP sent to your mobile
              </div>

              <InputOTP maxLength={6} onComplete={onOTPComplete}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>

              <div className="text-xs text-muted-foreground">
                Didn&apos;t receive the OTP?{" "}
                <button className="underline">Resend</button>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
