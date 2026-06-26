import React from 'react';
import { ShieldCheck, Lock, EyeOff, CloudOff, KeyRound, Check } from 'lucide-react';

export default function SecuritySection() {
  return (
    <section id="security" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Accent Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none ekg-grid-dark"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Card Wrap */}
        <div className="bg-gradient-to-br from-[#0c1428] to-[#0a0f1d] rounded-[2.5rem] border-2 border-primary-container/30 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle light leak */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Header Col */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center text-primary border border-primary/30 mx-auto lg:mx-0">
                <ShieldCheck className="w-10 h-10 text-primary-fixed-dim" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight">
                  Hospital-Grade Security System
                </h3>
                <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
                  Kami memahami bahwa data klinis pasien bersifat rahasia dan sensitif. SMART ECG mengimplementasikan arsitektur proteksi ganda untuk menjaga kedaulatan data medis sesuai regulasi kesehatan.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3 text-xs text-slate-400 font-mono">
                <span className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary" /> HIPPA Compliant
                </span>
                <span className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary" /> Supabase Sec.
                </span>
              </div>
            </div>

            {/* Right Features Grid Col */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
              
              {/* Feature 1 */}
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                    <Lock className="w-5 h-5 text-primary-fixed" />
                  </div>
                  <h4 className="font-sans font-bold text-slate-100 text-base sm:text-lg">
                    Secure Authentication
                  </h4>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pl-1">
                  Otentikasi aman berbasis Supabase yang dikombinasikan dengan sistem token registrasi khusus institusi rumah sakit / faskes rujukan.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                    <EyeOff className="w-5 h-5 text-primary-fixed" />
                  </div>
                  <h4 className="font-sans font-bold text-slate-100 text-base sm:text-lg">
                    Privacy Protection
                  </h4>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pl-1">
                  Fitur deteksi wajah dan auto-blur identitas tertulis pasien di kertas EKG untuk menjaga anonimitas serta mematuhi undang-undang kerahasiaan rekam medis.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                    <CloudOff className="w-5 h-5 text-primary-fixed" />
                  </div>
                  <h4 className="font-sans font-bold text-slate-100 text-base sm:text-lg">
                    Local Processing First
                  </h4>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pl-1">
                  Analisis pemindaian gambar dijalankan secara lokal di memori cache perangkat. Gambar EKG kertas tidak disimpan permanen di server luar, membatasi risiko kebocoran data.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                    <KeyRound className="w-5 h-5 text-primary-fixed" />
                  </div>
                  <h4 className="font-sans font-bold text-slate-100 text-base sm:text-lg">
                    Token AI Efficiency
                  </h4>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pl-1">
                  Penggunaan token API internal yang efisien, memastikan akses skrining berkelanjutan bagi tenaga perawat IGD tanpa hambatan kuota harian.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
