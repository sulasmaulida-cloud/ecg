import React from 'react';
import { AlertOctagon, Heart, ShieldAlert, BookOpen } from 'lucide-react';

export default function Disclaimer() {
  return (
    <section className="py-12 bg-slate-50 border-t border-b border-slate-200/60">
      <div className="max-w-4xl mx-auto px-6">
        <div className="rounded-2xl border-2 border-secondary bg-red-50/60 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start shadow-sm">
          {/* Warning Icon Container */}
          <div className="bg-secondary/10 p-3.5 rounded-xl text-secondary shrink-0">
            <AlertOctagon className="w-8 h-8 text-secondary" />
          </div>

          {/* Text Content */}
          <div className="space-y-3 text-left font-sans">
            <h3 className="text-lg sm:text-xl font-extrabold text-secondary tracking-tight">
              PENTING: Safety Disclaimer (Batas Tanggung Jawab)
            </h3>
            
            <p className="text-slate-900 font-bold text-sm sm:text-base leading-snug">
              SMART ECG adalah aplikasi asisten pendukung keputusan klinis (Clinical Decision Support System) yang ditujukan sebagai alat bantu skrining cepat awal perawat, BUKAN pengganti diagnosis final dokter spesialis jantung.
            </p>
            
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Tanggung jawab keputusan medis, klinis, dan terapi pasien tetap sepenuhnya berada di tangan tenaga kesehatan (klinisi) yang sah. Selalu jalankan protokol resusitasi darurat, kompresi dada, bantuan hidup dasar, dan lanjut segera (ACLS / BHD) apabila menemukan pasien dengan tanda-tanda ketidakstabilan hemodinamik kardiak. Jangan pernah menunda penanganan kegawatdaruratan kritis hanya untuk menunggu hasil analisis sistem digital ini.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
