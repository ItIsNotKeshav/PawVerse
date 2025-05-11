import { AuthForm } from "@/components/auth-form"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#E0FFFF] flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 paw-pattern opacity-[0.05]" />
      <div className="relative z-10 w-full max-w-md">
        <AuthForm type="signup" />
      </div>
    </div>
  )
}
