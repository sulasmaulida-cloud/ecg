import React from 'react';
import { Camera, HeartCrack, BookOpen, FileSpreadsheet, Sparkles, LayoutGrid } from 'lucide-react';

export default function BentoFeatures() {
  return (
    <section id="features" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Wave lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-3 text-xs font-semibold">
            <LayoutGrid className="w-3.5 h-3.5 text-primary" />
            Keunggulan Aplikasi
          </div>
          <h2 className="text-3xl lg:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
            Fitur Unggulan SMART ECG
          </h2>
          <p className="text-slate-500 font-sans text-base mt-3 leading-relaxed">
            Didesain khusus untuk mempermudah alur kerja perawat klinis dalam mengambil keputusan emergensi di garis depan pelayanan pasien kardiovaskular.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-4 gap-6 items-stretch">
          
          {/* Card 1: Pemindaian Cerdas (Col span 2) */}
          <div className="md:col-span-2 p-8 rounded-3xl bg-primary text-white relative overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
            {/* Background glowing circle */}
            <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-blue-500/30 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
            
            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold tracking-tight">
                Pemindaian Cerdas & Quality-Check
              </h3>
              <p className="text-blue-100 font-sans text-sm sm:text-base leading-relaxed">
                Ambil foto kertas hasil EKG 12-lead dengan kamera ponsel dalam posisi lanskap. Sistem cerdas kami mendeteksi sudut kemiringan secara otomatis, meluruskan gambar, serta memeriksa kualitas pencahayaan dan resolusi gambar untuk mematikan kelayakan analisis.
              </p>
            </div>
            
            <div className="pt-6 relative z-10 flex items-center gap-1.5 text-xs text-blue-200 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-blue-300 animate-pulse" />
              Anti-Blur & Auto-Crop Technology
            </div>
          </div>

          {/* Card 2: Deteksi Major Abnormality */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/15">
                <HeartCrack className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-900 tracking-tight">
                Deteksi Kelainan Mayor
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Mampu mengidentifikasi anomali klinis kritis seperti STEMI, AV Block, Tachyarrhythmia maligna, hingga tanda-tanda ketidakseimbangan elektrolit berat hanya dalam hitungan detik.
              </p>
            </div>
            <div className="pt-4 text-xs font-semibold text-secondary flex items-center gap-1">
              <span>Akurasi Skrining Maksimal</span>
            </div>
          </div>

          {/* Card 3: Mode Belajar (Learning) */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 border border-teal-100">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-900 tracking-tight">
                Mode Belajar (Learning Support)
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Membantu perawat pemula meningkatkan kompetensi membaca EKG mandiri. Menyediakan poin-poin penjelasan klinis interaktif mengenai pola-pola kelainan konduksi kelistrikan jantung.
              </p>
            </div>
            <div className="pt-4 text-xs font-semibold text-teal-600 flex items-center gap-1">
              <span>Sesuai Kurikulum KMB</span>
            </div>
          </div>

          {/* Card 4: Pelaporan SBAR & Checklist Terintegrasi (Col span 4) */}
          <div className="md:col-span-4 p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-300 border border-white/10">
                <FileSpreadsheet className="w-6 h-6 text-primary-fixed-dim" />
              </div>
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold tracking-tight text-white">
                Pelaporan SBAR & Checklist Terintegrasi
              </h3>
              <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
                Generate format laporan <span className="text-white font-semibold">SBAR (Situation, Background, Assessment, Recommendation)</span> secara instan dari hasil pemindaian. Dilengkapi dengan checklist interaktif algoritma gawat darurat jantung (AHA/ACLS terbaru) untuk memandu tindakan resusitasi pertama perawat sebelum dokter spesialis datang.
              </p>
            </div>
            
            <div className="hidden md:flex w-44 h-44 shrink-0 bg-slate-800/40 rounded-2xl border border-slate-800 items-center justify-center text-slate-500 hover:text-white transition-colors">
              <FileSpreadsheet className="w-16 h-16 stroke-1 text-primary-fixed" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
