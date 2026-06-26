import React, { useState } from 'react';
import { Smartphone, Scan, FileText, Info, ChevronRight, CheckCircle, Shield } from 'lucide-react';

interface ScreenItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  url: string;
  badge: string;
  features: string[];
}

export default function AppShowcase() {
  const [activeScreenIndex, setActiveScreenIndex] = useState<number>(0);

  const screens: ScreenItem[] = [
    {
      id: 'halaman-utama',
      title: 'Halaman Utama (Beranda)',
      subtitle: 'Navigasi Cepat & Status Token',
      desc: 'Pintu gerbang aplikasi dengan desain bersih dan informatif. Perawat dapat dengan mudah memantau status token akses aktif, sisa kuota pencarian, serta petunjuk cepat pengoperasian aplikasi di ruang rawat.',
      url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiORcSXKKwwRBbqVZUQvPiKTuI1YX9fgh2PXoOpH_PFsm-j6BhWucmXd8P0bRQY2GykQyvq8OlMXc7K6N9jND5wzAmbjqbdCyJuaMFd1X_otvs75sfMGA0dNCu312c-IQf80WKWQ49wg_mHoy8K7z8irapna_glOQ_Sr8mPriKlirnRRd1ScfBvjy9q-2w/s1600/WhatsApp%20Image%202026-06-26%20at%2023.32.32%20(2).jpeg',
      badge: 'Dashboard Akses',
      features: [
        'Pemantauan status token real-time',
        'Navigasi ringkas ke fitur pemindaian',
        'Indikator kuota pencarian AI',
        'Tampilan modern, ramah di mata perawat'
      ]
    },
    {
      id: 'scan-ekg',
      title: 'Halaman Pemindaian (Scan EKG)',
      subtitle: 'Kamera Cerdas Pengolah Gambar',
      desc: 'Fitur utama untuk memindai lembar kertas EKG 12-lead. Menggunakan modul kamera teroptimasi untuk mengambil gambar strip EKG secara horizontal dengan grid bantuan visual guna memastikan posisi presisi dan hasil optimal.',
      url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj291ctImD6fb_tn-Dva4f7zNyvALokq3pDXEiVN2hGPRLWty7NEIf1sHmau6zpQBqlUwjAkyyi5l1QsKi3BVaQID2H3_yvTMvbsWRP8tj7ZCrTc0XV0XrmmvdwYUIFLuiBuIXMm8ZuSMYscqX7kFF1Lk4M7PSUeI-kOUD0sb0me_GWiS9vayyMQxqzGTw/s1600/WhatsApp%20Image%202026-06-26%20at%2023.32.32%20(1).jpeg',
      badge: 'Computer Vision',
      features: [
        'Panduan pemotretan horizontal (landscape)',
        'Sistem deteksi fokus otomatis (Auto-Focus)',
        'Pemrosesan kontras garis grid kertas EKG',
        'Minim distorsi visual dan noise bayangan'
      ]
    },
    {
      id: 'laporan-sbar',
      title: 'Halaman Laporan Klinis (Report)',
      subtitle: 'Analisis AI & Auto-Generate SBAR',
      desc: 'Menampilkan analisis interpretasi irama jantung hasil deteksi kecerdasan buatan. Dilengkapi tombol salin cepat untuk teks laporan SBAR (Situation-Background-Assessment-Recommendation) yang siap dikirimkan kepada dokter penanggung jawab.',
      url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhD-Oq_Zqxuy24v3hH_B3x8Kzk1JhotLSAVzhdODBgxFRYI-GvB4hqvdGhYV1sb0nASAluGLoe3YQ3qgjCFUa6jueLHcM5ZCRZcaYkUzo8SXNFz8IuY0ttFBND4946STBtM74t5LH3SVGNJZ6VB53hMqNWS9lQDicL2YEzOnX0BfpbWoNxsrz4e4hsxW04/s1600/WhatsApp%20Image%202026-06-26%20at%2023.32.32.jpeg',
      badge: 'Clinical Decision Support',
      features: [
        'Deteksi kelainan mayor (STEMI, dll)',
        'Penyusunan format rujukan SBAR instan',
        'Tombol salin satu klik (Copy to Clipboard)',
        'Rekomendasi langkah awal keperawatan'
      ]
    },
    {
      id: 'tentang-aplikasi',
      title: 'Halaman Tentang Aplikasi (About)',
      subtitle: 'Kredibilitas Akademik & Riset',
      desc: 'Memuat informasi detail mengenai tim pengembang dari FIK UNISSULA, tujuan penelitian, metodologi klinis, serta dasar validasi akademis yang mendasari pengembangan sistem asisten asuhan keperawatan kardiak ini.',
      url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjT6sHLFOiXZ6EB7J981LvUDSzjCVliZhavijFVKeUwB86WDzbxla1na5gmjHAul09mr7YssBgDuqD8dSbcKwhSYUAdyXKb_uJkEusEuVmGhu_AKrmITKQN_pfSm-9QIJMZ_3UOmqdQz35lQEREdS4hSiWocEDASMoP9TC16uL6pLAdQ9OE_mLE6raWDGk/s1600/WhatsApp%20Image%202026-06-26%20at%2023.32.31.jpeg',
      badge: 'Riset Unissula',
      features: [
        'Dokumentasi tim peneliti KMB FIK UNISSULA',
        'Informasi lisensi dan versi aplikasi',
        'Dukungan akademis keperawatan nasional',
        'Integrasi literatur klinis mutakhir'
      ]
    }
  ];

  return (
    <section id="showcase" className="py-20 bg-slate-50 relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none ekg-grid"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-3 text-xs font-semibold">
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            Galeri Antarmuka
          </div>
          <h2 className="text-3xl lg:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
            Eksplorasi Antarmuka SMART ECG
          </h2>
          <p className="text-slate-500 font-sans text-base mt-3 leading-relaxed">
            Didukung oleh desain visual modern bertema klinis gelap (dark theme) yang hemat daya baterai ponsel, kontras tinggi, dan nyaman digunakan di lingkungan IGD minim pencahayaan sekalipun.
          </p>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: App Description & Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">
                Pilih Tampilan
              </span>
              <p className="text-xs text-slate-400">Pilih salah satu menu di bawah untuk melihat detail tangkapan layar aplikasi:</p>
            </div>

            {/* Selection Buttons */}
            <div className="space-y-3">
              {screens.map((screen, idx) => {
                const isActive = activeScreenIndex === idx;
                return (
                  <button
                    key={screen.id}
                    onClick={() => setActiveScreenIndex(idx)}
                    className={`w-full p-4 rounded-2xl text-left border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isActive 
                        ? 'bg-white border-primary shadow-md text-slate-900 pl-5' 
                        : 'bg-slate-100/60 border-slate-200 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-extrabold text-sm ${
                        isActive ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-sans font-extrabold text-sm sm:text-base leading-tight">
                          {screen.title}
                        </h4>
                        <p className="text-[11px] opacity-70 font-sans">{screen.subtitle}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1 text-primary' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Dynamic Features Checklist */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {screens[activeScreenIndex].badge}
              </span>
              <h3 className="font-sans font-extrabold text-slate-900 text-lg">
                {screens[activeScreenIndex].title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                {screens[activeScreenIndex].desc}
              </p>
              
              <div className="border-t border-slate-100 pt-4 space-y-2.5">
                {screens[activeScreenIndex].features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700 font-sans">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Phone Container with Real Screenshot */}
          <div className="lg:col-span-7 flex justify-center items-center relative">
            {/* Visual background accents */}
            <div className="absolute w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
            <div className="absolute w-60 h-60 bg-secondary/10 rounded-full blur-3xl pointer-events-none -z-10 bottom-0 right-10"></div>

            {/* Simulated Phone Frame with Screen Container */}
            <div className="relative max-w-[310px] sm:max-w-[340px] w-full bg-slate-900 rounded-[3rem] p-4 shadow-2xl border-[10px] border-slate-850 group">
              {/* Speaker / Camera Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-slate-900 rounded-b-2xl z-25 flex items-center justify-center">
                <div className="w-10 h-1 bg-slate-700 rounded-full mb-1"></div>
              </div>

              {/* Real Screen Image Frame */}
              <div className="relative aspect-[9/19.5] w-full rounded-[2.2rem] overflow-hidden bg-slate-950 border border-slate-800 shadow-inner">
                {/* Active Screenshot */}
                <img 
                  src={screens[activeScreenIndex].url} 
                  alt={screens[activeScreenIndex].title}
                  className="w-full h-full object-cover object-center animate-fade-in transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle glass gloss effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
              </div>

              {/* Home Indicator line */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-white/35 rounded-full" />
            </div>

            {/* Float Badge Status */}
            <div className="absolute -right-4 top-12 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-slate-100 hidden sm:flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-emerald-500" />
              <div className="text-left">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Status Validasi</p>
                <p className="text-xs font-bold text-slate-800">Beta Version 1.0</p>
              </div>
            </div>

            {/* Float Badge 2 */}
            <div className="absolute -left-6 bottom-16 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-slate-100 hidden sm:flex items-center gap-2.5">
              <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
                <Scan className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Skrining Akurat</p>
                <p className="text-xs font-bold text-slate-800">12-Lead Support</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
