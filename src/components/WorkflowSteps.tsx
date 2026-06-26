import React from 'react';
import { Key, Camera, BrainCircuit, HeartHandshake, HelpCircle } from 'lucide-react';

export default function WorkflowSteps() {
  const steps = [
    {
      num: '1',
      title: 'Login & Aktivasi Token',
      desc: 'Masuk dengan kredensial institusi Anda dan masukkan token akses aktif untuk memulai operasional skrining.',
      icon: Key,
    },
    {
      num: '2',
      title: 'Ambil Foto Kertas EKG',
      desc: 'Posisikan kamera ponsel secara lanskap di atas kertas EKG 12-lead. Sejajarkan garis bantu bidik dan ambil gambar.',
      icon: Camera,
    },
    {
      num: '3',
      title: 'Analisis AI Instan',
      desc: 'Kecerdasan buatan mengevaluasi ke-12 sadapan, mendeteksi kelainan mayor (seperti elevasi segmen ST), dan memunculkan diagnosis skrining.',
      icon: BrainCircuit,
    },
    {
      num: '4',
      title: 'Eskalasi Cepat SBAR',
      desc: 'Salin SBAR otomatis hasil skrining dan gunakan checklist tindakan darurat untuk melapor secara kredibel ke Dokter spesialis.',
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-3 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            Langkah Mudah
          </div>
          <h2 className="text-3xl lg:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
            Cara Kerja Sederhana
          </h2>
          <p className="text-slate-500 font-sans text-base mt-3 leading-relaxed">
            Hanya butuh empat langkah taktis untuk mengubah pembacaan EKG teknis menjadi bentuk laporan eskalasi klinis yang andal dan terstandar.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-16 left-1/8 right-1/8 h-0.5 bg-slate-100 z-0 pointer-events-none"></div>

          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                {/* Number / Icon Bubble */}
                <div className="w-20 h-20 rounded-full bg-slate-50 border-4 border-white group-hover:border-primary shadow-lg flex items-center justify-center mb-6 transition-all duration-300 relative">
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center shadow-md">
                    {step.num}
                  </div>
                  <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                </div>

                <h4 className="font-sans font-extrabold text-slate-950 text-base sm:text-lg mb-2">
                  {step.title}
                </h4>
                
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed px-2 font-sans">
                  {step.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
