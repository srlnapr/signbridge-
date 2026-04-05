import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SignBridge - Platform Pembelajaran Inklusif untuk Siswa Tunarungu",
  description:
    "SignBridge membantu siswa tunarungu di SLB belajar melalui subtitle adaptif, dukungan bahasa isyarat AI, rangkuman cerdas, dan kuis interaktif.",
  keywords: ["SLB", "tunarungu", "pendidikan inklusif", "bahasa isyarat", "AI learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
