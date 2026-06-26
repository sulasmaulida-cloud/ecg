import React from 'react';
import { 
  Download, Smartphone, Settings, ShieldAlert, CheckCircle, 
  ArrowDownToLine, ExternalLink, HelpCircle, AlertCircle 
} from 'lucide-react';

export default function InstallTutorial() {
  const downloadLink = "https://drive.google.com/file/d/1Ofhx1IUJz5w6O61qv9m4YflxcoREKn-F/view?usp=sharing";

  const steps = [
    {
      num: '01',
      title: 'Unduh Berkas APK',
      desc: 'Klik tombol "Unduh Aplikasi" di atas. Anda akan diarahkan ke Google Drive resmi kami. Klik ikon "Unduh" (panah ke bawah) di pojok kanan atas layar Google Drive untuk mengunduh berkas SMART_ECG_BETA.apk.',
      icon: ArrowDownToLine,
    },
    {
      num: '02',
      title: 'Aktifkan Sumber Tidak Dikenal',
      desc: 'Buka Menu Pengaturan (Settings) di HP Android Anda. Masuk ke Keamanan / Privasi, lalu aktifkan opsi "Instal Aplikasi dari Sumber Tidak Dikenal" (Install Unknown Apps) untuk aplikasi browser Anda (seperti Chrome) atau File Manager.',
      icon: Settings,
    },
    {
      num: '03',
      title: 'Instal Berkas APK',
      desc: 'Buka aplikasi Pengelola File / File Manager di ponsel Anda, temukan berkas APK yang baru saja diunduh di folder "Download". Ketuk berkas tersebut lalu pilih opsi "Instal" untuk memulai pemasangan.',
      icon: Smartphone,
    },
    {
      num: '04',
      title: 'Konfirmasi Peringatan Play Protect',
      desc: 'Karena aplikasi ini berstatus Beta dan belum didistribusikan via Play Store, Google Play Protect mungkin menampilkan peringatan "Blocked by Play Protect". Cukup klik opsi "Instal Saja" (Install Anyway) untuk melanjutkan instalasi.',
      icon: ShieldAlert,
    }
  ];

  return (
    <section id="install" className="py-20 bg-slate-900 text-white relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none ekg-grid-dark"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-blue-300 mb-3 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            Panduan Instalasi APK
          </div>
          <h2 className="text-3xl lg:text-4xl font-sans font-extrabold tracking-tight">
            Cara Menginstal Aplikasi (Versi Beta)
          </h2>
          <p className="text-slate-400 font-sans text-base mt-3 leading-relaxed">
            Aplikasi SMART ECG saat ini masih berada dalam fase uji coba klinis (Beta) dan didistribusikan secara mandiri via Google Drive. Ikuti petunjuk singkat berikut untuk melakukan pemasangan langsung pada ponsel Android Anda.
          </p>
        </div>

        {/* Tutorial Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* Left: Interactive Step Cards */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                return (
                  <div key={idx} className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xl font-extrabold text-primary animate-pulse">
                          {step.num}
                        </span>
                        <div className="p-2 bg-slate-800 rounded-xl text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>
                      <h4 className="font-sans font-bold text-slate-100 text-base mb-2 group-hover:text-white">
                        {step.title}
                      </h4>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Informational/Alert Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-gradient-to-br from-[#0c1428] to-[#0a0f1d] border border-primary/20 p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute -right-24 -bottom-24 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-500/10 rounded-xl text-red-400 border border-red-500/15 animate-pulse">
                  <AlertCircle className="w-5 h-5 text-secondary" />
                </div>
                <h4 className="font-sans font-bold text-white text-base">
                  Penting Sebelum Menginstal
                </h4>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans text-left">
                <p>
                  Aplikasi ini dikembangkan khusus untuk perangkat berbasis <span className="text-white font-semibold">Android (minimal versi 8.0 Oreo ke atas)</span>. Saat ini versi iOS belum tersedia.
                </p>
                
                <p>
                  Karena berkas APK diunduh di luar Google Play Store, Android memproteksi ponsel Anda dengan memunculkan verifikasi tambahan. Kami menjamin berkas APK di Google Drive kami <span className="text-emerald-400 font-semibold">100% aman, bebas malware, dan bersih</span> dari skrip berbahaya karena diproduksi langsung dari lingkungan akademis resmi FIK UNISSULA.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-800 mt-6">
              <a
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-primary hover:bg-primary/95 text-white rounded-xl text-center font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-95"
              >
                <Download className="w-4 h-4" />
                Download APK Sekarang
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <p className="text-center text-[10px] text-slate-500 font-mono mt-3 uppercase tracking-wider">
                Host: Google Drive (Secure Server)
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
