"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Demo login logic
    await new Promise((r) => setTimeout(r, 800));

    if (email === "andi@signbridge.id" || email === "bela@signbridge.id" || email === "citra@signbridge.id" || email === "dian@signbridge.id") {
      router.push("/student/dashboard");
    } else if (email === "sari@signbridge.id" || email === "budi@signbridge.id") {
      router.push("/teacher/dashboard");
    } else if (email === "admin@signbridge.id") {
      router.push("/admin/dashboard");
    } else {
      setError("Email atau kata sandi tidak valid. Coba akun demo di bawah.");
    }
    setIsLoading(false);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Kata Sandi</Label>
            <Link href="/forgot-password" className="text-xs text-blue-600 hover:underline">
              Lupa kata sandi?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm p-3">
            {error}
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" disabled={isLoading} variant="gradient">
          {isLoading ? <Loader2 className="animate-spin" size={16} /> : "Masuk"}
        </Button>
      </form>

      {/* Demo accounts */}
      <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
        <p className="text-xs font-semibold text-blue-700 mb-2">💡 Akun Demo</p>
        <div className="space-y-1 text-xs text-blue-600">
          <p><strong>Siswa:</strong> andi@signbridge.id</p>
          <p><strong>Guru:</strong> sari@signbridge.id</p>
          <p><strong>Admin:</strong> admin@signbridge.id</p>
          <p className="text-blue-500 mt-1">Password: demo123 (atau apa saja)</p>
        </div>
      </div>
    </div>
  );
}
