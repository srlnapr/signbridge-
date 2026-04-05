import Link from "next/link";
import { ShieldCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-xl">SignBridge</span>
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Mail className="text-blue-600" size={22} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Reset Kata Sandi</h1>
          <p className="text-gray-500 text-sm">
            Masukkan email Anda dan kami akan mengirimkan tautan untuk mereset kata sandi.
          </p>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="nama@email.com" />
          </div>
          <Button variant="gradient" className="w-full" size="lg">
            Kirim Tautan Reset
          </Button>
          <div className="text-center">
            <Link href="/sign-in" className="text-sm text-blue-600 hover:underline">
              Kembali ke halaman masuk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
