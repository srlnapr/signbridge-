import Link from "next/link";
import { ShieldCheck, BookOpen, HandMetal, Brain } from "lucide-react";
import { SignInForm } from "@/components/auth/SignInForm";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white text-xl">SignBridge</span>
        </Link>

        <div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-snug">
            Selamat datang kembali di platform pembelajaran inklusif
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Lanjutkan perjalanan belajarmu hari ini.
          </p>
          <div className="space-y-4">
            {[
              { icon: BookOpen, text: "Akses ratusan pelajaran interaktif" },
              { icon: HandMetal, text: "Dukungan bahasa isyarat visual" },
              { icon: Brain, text: "Rangkuman AI untuk setiap materi" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-white">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </div>
                <span className="text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-blue-200 text-sm">
          © 2024 SignBridge. Platform Pembelajaran Inklusif Indonesia.
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">SignBridge</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Masuk ke akun Anda</h1>
            <p className="text-gray-500 text-sm">
              Belum punya akun?{" "}
              <Link href="/sign-up" className="text-blue-600 hover:underline font-medium">
                Daftar gratis
              </Link>
            </p>
          </div>

          <SignInForm />
        </div>
      </div>
    </div>
  );
}
