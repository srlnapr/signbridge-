"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Plus, Trash2, CheckCircle, Loader2, Video, Image } from "lucide-react";
import { SUBJECTS, CLASS_LEVELS } from "@/lib/demo-data";

export default function TeacherUploadPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([{ question: "", options: ["", "", "", ""], correct: "a" }]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitted(true);
    setIsLoading(false);
  };

  const addQuestion = () => {
    setQuizQuestions((prev) => [...prev, { question: "", options: ["", "", "", ""], correct: "a" }]);
  };

  const removeQuestion = (idx: number) => {
    setQuizQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  if (isSubmitted) {
    return (
      <div className="p-6 lg:p-8 max-w-2xl">
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pelajaran Berhasil Diunggah!</h2>
          <p className="text-gray-500 mb-2">Sistem sedang memproses:</p>
          <ul className="text-sm text-gray-600 space-y-1 mb-6 text-left max-w-sm mx-auto">
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Menyimpan pelajaran ke database</li>
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Membuat ringkasan AI otomatis</li>
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Membuat placeholder subtitle</li>
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Membuat kartu kosakata isyarat</li>
          </ul>
          <div className="flex gap-3 justify-center">
            <Button variant="gradient" onClick={() => setIsSubmitted(false)}>
              Upload Pelajaran Baru
            </Button>
            <Button variant="outline" onClick={() => window.location.href = "/teacher/lessons"}>
              Lihat Semua Pelajaran
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Upload Pelajaran Baru</h1>
        <p className="text-gray-500 mt-1">Lengkapi informasi pelajaran untuk siswa.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Informasi Dasar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Judul Pelajaran *</Label>
              <Input id="title" placeholder="Contoh: Operasi Penjumlahan Bilangan Bulat" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">Deskripsi</Label>
              <Textarea id="desc" placeholder="Jelaskan isi dan tujuan pelajaran ini..." rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Mata Pelajaran *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih mapel" />
                  </SelectTrigger>
                  <SelectContent>
                    {SUBJECTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tingkat Kelas *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kelas" />
                  </SelectTrigger>
                  <SelectContent>
                    {CLASS_LEVELS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Media</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-2 block">Video Pelajaran *</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-300 transition-colors cursor-pointer">
                <Video size={32} className="text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Klik atau seret file video ke sini</p>
                <p className="text-xs text-gray-400 mt-1">MP4, WebM (maks. 500MB)</p>
                <Button variant="outline" size="sm" className="mt-3" type="button">
                  <Upload size={14} className="mr-1" />
                  Pilih File
                </Button>
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Thumbnail (Opsional)</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-300 transition-colors cursor-pointer">
                <Image size={24} className="text-gray-300 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-gray-500">Upload gambar thumbnail</p>
                <p className="text-xs text-gray-400">JPG, PNG (maks. 5MB)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transcript */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Transkrip & Kosakata</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="transcript">Transkrip Pelajaran</Label>
              <Textarea
                id="transcript"
                placeholder="Masukkan transkrip teks pelajaran atau biarkan kosong untuk di-generate otomatis..."
                rows={5}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vocab">Kata Kunci Kosakata (pisah dengan koma)</Label>
              <Input id="vocab" placeholder="Contoh: penjumlahan, pengurangan, bilangan bulat, hasil" />
              <p className="text-xs text-gray-500">Kata-kata ini akan dibuatkan kartu kosakata bahasa isyarat secara otomatis.</p>
            </div>
          </CardContent>
        </Card>

        {/* Quiz */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Pertanyaan Kuis</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
                <Plus size={14} className="mr-1" />
                Tambah Pertanyaan
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {quizQuestions.map((q, idx) => (
              <div key={idx} className="rounded-xl border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-700">Pertanyaan {idx + 1}</p>
                  {quizQuestions.length > 1 && (
                    <button type="button" onClick={() => removeQuestion(idx)} className="text-red-400 hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <Input placeholder="Tulis pertanyaan di sini..." />
                <div className="grid grid-cols-2 gap-2">
                  {["A", "B", "C", "D"].map((opt) => (
                    <Input key={opt} placeholder={`Pilihan ${opt}`} />
                  ))}
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Jawaban Benar</Label>
                  <Select defaultValue="a">
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a">Pilihan A</SelectItem>
                      <SelectItem value="b">Pilihan B</SelectItem>
                      <SelectItem value="c">Pilihan C</SelectItem>
                      <SelectItem value="d">Pilihan D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Mengunggah Pelajaran...
            </>
          ) : (
            <>
              <Upload size={16} />
              Unggah Pelajaran
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
