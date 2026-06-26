import React, { useState, useEffect } from 'react';
import { HeartPulse, Download, ShieldCheck, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeTab: string;
}

export default function Navbar({ onNavigate, activeTab }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const downloadLink = "https://drive.google.com/file/d/1Ofhx1IUJz5w6O61qv9m4YflxcoREKn-F/view?usp=sharing";

  const navItems = [
    { id: 'hero', label: 'Beranda' },
    { id: 'features', label: 'Fitur' },
    { id: 'showcase', label: 'Tampilan Aplikasi' },
    { id: 'install', label: 'Cara Install' },
    { id: 'security', label: 'Keamanan' },
  ];

  return (
    <header 
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <HeartPulse className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-extrabold text-xl tracking-tight text-primary">SMART ECG</span>
              <span className="bg-secondary/10 text-secondary text-[10px] font-bold px-1.5 py-0.5 rounded-full">AI Support</span>
            </div>
            <p className="text-[9px] text-slate-500 font-mono tracking-wider -mt-0.5 uppercase">Clinical Precision</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-sans font-medium text-sm tracking-wide transition-colors duration-200 relative py-1 hover:text-primary ${
                activeTab === item.id 
                  ? 'text-primary' 
                  : 'text-slate-600'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#security"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('security');
            }}
            className="px-4 py-2 text-slate-600 hover:text-primary transition-colors text-sm font-semibold flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            Hospital Grade
          </a>
          <a
            href={downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-primary hover:bg-primary/95 text-white rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm active:scale-95 transition-all"
          >
            <Download className="w-4 h-4" />
            Download APK
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-primary text-white rounded-md text-xs font-semibold flex items-center gap-1 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            APK
          </a>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-5 px-6 flex flex-col gap-4 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 font-semibold text-base border-b border-slate-50 ${
                activeTab === item.id ? 'text-primary pl-2 border-l-2 border-primary' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="#security"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('security');
                setMobileMenuOpen(false);
              }}
              className="py-2.5 px-4 text-center border border-slate-200 text-slate-700 rounded-lg font-bold text-sm"
            >
              Clinical Validation
            </a>
            <a
              href={downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 text-center bg-primary text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download APK (Google Drive)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
