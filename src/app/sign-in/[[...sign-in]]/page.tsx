import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F8F9FA] p-4 dark:bg-gray-950">
      <SignIn />
    </div>
  );
}
