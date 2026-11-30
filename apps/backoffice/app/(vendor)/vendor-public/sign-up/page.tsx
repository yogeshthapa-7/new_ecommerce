// import { SignUpForm } from "@lapsi/blocks/components/auth/sign-up";
import { SignUpForm } from "@lapsi/ui/blocks/auth/sign-up";
export default function LoginPage() {
  return (
    <div className="bg-background flex min-h-[calc(100vh-45vh)] flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignUpForm />
      </div>
    </div>
  );
}
