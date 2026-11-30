import { LoginForm } from "@lapsi/ui/blocks/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm
          redirectPath="/admin"
          title="Welcome to Kalankash"
          description="Sign in to your admin account"
        />
      </div>
    </div>
  );
}
