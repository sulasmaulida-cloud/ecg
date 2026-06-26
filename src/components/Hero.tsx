import React from 'react';
import { Download, Play, HelpCircle, HeartPulse, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  onExploreShowcase: () => void;
  onExploreInstall: () => void;
}

export default function Hero({ onExploreShowcase, onExploreInstall }: HeroProps) {
  const downloadLink = "https://drive.google.com/file/d/1Ofhx1IUJz5w6O61qv9m4YflxcoREKn-F/view?usp=sharing";
  const mainAppMockup = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiORcSXKKwwRBbqVZUQvPiKTuI1YX9fgh2PXoOpH_PFsm-j6BhWucmXd8P0bRQY2GykQyvq8OlMXc7K6N9jND5wzAmbjqbdCyJuaMFd1X_otvs75sfMGA0dNCu312c-IQf80WKWQ49wg_mHoy8K7z8irapna_glOQ_Sr8mPriKlirnRRd1ScfBvjy9q-2w/s1600/WhatsApp%20Image%202026-06-26%20at%2023.32.32%20(2).jpeg";

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-slate-50 to-blue-50/75 pt-32 pb-20 lg:pt-40 lg:pb-32 border-b border-slate-100">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none ekg-grid"></div>
      
      {/* Dynamic Background Circles */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-red-100/20 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Side: Copywriting */}
        <div className="space-y-6 lg:space-y-8 text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 shadow-sm">
            <HeartPulse className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-primary font-sans font-semibold text-xs tracking-wide">
              Clinical Decision Support AI — Versi Beta 1.0
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-primary leading-tight tracking-tight">
            SMART ECG: Keputusan Cepat, Eskalasi Tepat, <span className="text-secondary relative inline-block">Selamatkan Nyawa<span className="absolute bottom-1.5 left-0 w-full h-2 bg-secondary/10 -z-10 rounded"></span></span>.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-xl">
            Asisten cerdas pendukung keputusan klinis perawat IGD dan ruang rawat jantung. Lakukan skrining cepat kelainan jantung mayor langsung dari lembar kertas foto EKG 12-lead hanya dalam 3 detik!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary hover:bg-primary/95 text-white rounded-xl font-sans font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all group"
            >
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              Unduh Aplikasi Android (APK)
            </a>
            
            <button
              onClick={onExploreInstall}
              className="px-8 py-4 border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary/5 rounded-xl font-sans font-bold text-base flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <HelpCircle className="w-5 h-5 text-primary" />
              Cara Menginstal APK
            </button>
          </div>

          {/* Secondary CTA */}
          <div className="flex items-center gap-6 pt-2">
            <button
              onClick={onExploreShowcase}
              className="text-xs font-bold text-slate-500 hover:text-primary flex items-center gap-1.5 transition-colors group cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Lihat Tampilan Aplikasi SMART ECG
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Affiliation / Credit footer */}
          <div className="pt-6 border-t border-slate-200/60 max-w-lg">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-500 font-sans italic leading-relaxed">
                Dikembangkan oleh <span className="font-semibold text-slate-700">Peminatan Keperawatan Medikal Bedah (KMB)</span> - Fakultas Ilmu Keperawatan, Universitas Islam Sultan Agung (UNISSULA) Semarang.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Showcase Device Frame */}
        <div className="relative mx-auto lg:mx-0 lg:ml-auto max-w-sm sm:max-w-md">
          {/* EKG Grid Frame background */}
          <div className="relative ekg-grid p-6 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden group">
            {/* Soft inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/30 via-transparent to-red-50/10 pointer-events-none"></div>

            {/* Smart Phone Frame */}
            <div className="relative aspect-[9/19.5] w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-[2.5rem] overflow-hidden border-[8px] border-slate-800 bg-slate-900 shadow-inner group-hover:scale-[1.01] transition-transform duration-500">
              {/* Speaker & Camera Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-28 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                <div className="w-8 h-1 bg-slate-700 rounded-full mb-1"></div>
              </div>

              {/* Application Screenshot Image */}
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${mainAppMockup}')` }}
              >
                {/* Simulated Glow Overlay */}
                <div className="absolute inset-0 bg-blue-500/5 mix-blend-color-burn pointer-events-none"></div>
              </div>
            </div>

            {/* Floating Stats Card 1 */}
            <div className="absolute -left-4 bottom-1/4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: '3.5s' }}>
              <div className="bg-red-50 p-2.5 rounded-xl text-secondary">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 font-sans font-bold tracking-wider uppercase">Skrining Cepat</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-mono text-xl font-extrabold text-slate-800">~3</span>
                  <span className="text-xs text-slate-500">Detik</span>
                </div>
              </div>
            </div>

            {/* Floating Stats Card 2 */}
            <div className="absolute -right-4 top-1/4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: '4.5s' }}>
              <div className="bg-teal-50 p-2.5 rounded-xl text-teal-600">
                <Sparkles className="w-5 h-5 text-teal-500" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 font-sans font-bold tracking-wider uppercase">Fase Riset</p>
                <p className="font-sans text-sm font-extrabold text-slate-800">Uji Beta Klinis</p>
                <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1 py-0.5 rounded">Aman & Teruji</span>
              </div>
            </div>
          </div>
          
          {/* Mockup Shadow */}
          <div className="absolute -bottom-6 left-1/10 w-4/5 h-6 bg-slate-900/10 rounded-full blur-xl z-0 pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
