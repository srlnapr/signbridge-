import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-xl">SignBridge</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Buat akun baru</h1>
          <p className="text-gray-500 text-sm">
            Sudah punya akun?{" "}
            <Link href="/sign-in" className="text-blue-600 hover:underline font-medium">
              Masuk
            </Link>
          </p>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <SignUpForm />
        </div>
      </div>
    </div>
  );
}
