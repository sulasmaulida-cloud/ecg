import React from 'react';
import { HeartPulse, Download, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  const downloadLink = "https://drive.google.com/file/d/1Ofhx1IUJz5w6O61qv9m4YflxcoREKn-F/view?usp=sharing";

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      
      {/* Top Pre-Footer Call to Action */}
      <div className="max-w-7xl mx-auto px-6 py-16 border-b border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-sans font-extrabold text-white tracking-tight">
              Siap mempercepat alur penanganan pasien jantung?
            </h3>
            <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl">
              Gabung dengan ekosistem perawat cerdas masa depan. Akselerasi penegakan keputusan EKG di garis terdepan secara andal.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <a
              href={downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary hover:bg-primary/95 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 text-center"
            >
              <Download className="w-4 h-4" />
              Download SMART ECG
            </a>
            
            <a
              href="mailto:lovaedy950@gmail.com"
              className="px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
            >
              <Mail className="w-4 h-4" />
              Hubungi Tim KMB
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links and Affiliation */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-12 gap-8 text-sm">
        
        {/* Brand & Copy Column */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 p-1.5 rounded-lg border border-primary/20 text-primary">
              <HeartPulse className="w-5 h-5 text-primary-fixed-dim" />
            </div>
            <span className="font-sans font-extrabold text-lg text-white tracking-tight">SMART ECG</span>
          </div>
          
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-sans">
            SMART ECG adalah sistem pendukung keputusan klinis skrining EKG berbasis kecerdasan buatan, dirancang untuk mendukung tugas perawat gawat darurat dan medikal bedah di seluruh Indonesia.
          </p>

          <p className="text-[11px] text-slate-500 font-sans">
            Afiliasi Riset: Program Studi Keperawatan, Fakultas Ilmu Keperawatan, Universitas Islam Sultan Agung (UNISSULA) Semarang.
          </p>
        </div>

        {/* Resources column */}
        <div className="lg:col-span-3 space-y-3 text-left">
          <h4 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase">Tautan Resmi</h4>
          <ul className="space-y-2 text-xs font-sans">
            <li>
              <a href="#features" className="hover:text-white transition-colors">Fitur Aplikasi</a>
            </li>
            <li>
              <a href="#showcase" className="hover:text-white transition-colors">Tampilan Antarmuka (Screenshots)</a>
            </li>
            <li>
              <a href="#install" className="hover:text-white transition-colors">Panduan Instalasi APK</a>
            </li>
            <li>
              <a href={downloadLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                Unduh APK Google Drive <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="lg:col-span-4 space-y-3 text-left">
          <h4 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase">Kontak & Informasi</h4>
          <ul className="space-y-2 text-xs font-sans text-slate-400">
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>lovaedy950@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>+62 (024) 658 3584 (FIK Unissula)</span>
            </li>
            <li className="text-[11px] text-slate-500 italic mt-2">
              Jl. Kaligawe Raya No.Km.4, Terboyo Kulon, Kec. Genuk, Kota Semarang, Jawa Tengah 50112
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className="bg-slate-950 py-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-slate-500 font-sans text-center sm:text-left">
            © 2026 Inovasi Keperawatan Medikal Bedah. Fakultas Ilmu Keperawatan - Universitas Islam Sultan Agung. All Rights Reserved.
          </p>

          <div className="flex gap-6 font-sans text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Clinical Validation</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
