import React, { useState, useEffect } from 'react';
import { Shuffle, Upload, Lock } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
  onRandom: () => void;
  onUploadClick: () => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  pendingCount: number;
}

export const Header: React.FC<HeaderProps> = ({ 
  onHomeClick,
  onRandom, 
  onUploadClick, 
  isAdmin, 
  onToggleAdmin,
  pendingCount 
}) => {
  // Secret admin trigger logic
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (clickCount > 0) {
      timer = setTimeout(() => setClickCount(0), 1000); // Reset after 1 second of inactivity
    }
    if (clickCount >= 5) {
      onToggleAdmin();
      setClickCount(0);
    }
    return () => clearTimeout(timer);
  }, [clickCount, onToggleAdmin]);

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);
    onHomeClick(); // Navigate home
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-neutral-100 shadow-sm transition-all duration-300">
      <div className="w-full flex flex-col items-center justify-center py-4 space-y-3 relative">
        
        {/* Admin Indicator (Absolute Positioned for subtlety) */}
        {isAdmin && (
          <div className="absolute top-4 right-4 flex items-center text-[10px] font-mono text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100 animate-pulse">
            <Lock size={10} className="mr-1" />
            ADMIN {pendingCount > 0 && `(${pendingCount})`}
          </div>
        )}

        {/* Logo Lockup */}
        <div 
          className="flex flex-col items-center group cursor-pointer" 
          onClick={handleLogoClick}
          role="button"
          aria-label="Stock Photo Home"
        >
          <div className="bg-[#d32f2f] px-5 py-2 shadow-sm transform transition-transform duration-200 group-hover:scale-[1.02] group-active:scale-95">
            <h1 className="text-3xl font-black italic text-white tracking-tighter leading-none font-sans lowercase">
              stock photo
            </h1>
          </div>
          <p className="mt-1 text-[10px] font-bold font-mono text-neutral-800 tracking-[0.25em] lowercase transition-colors duration-300 group-hover:text-red-600">
            a live zine
          </p>
        </div>

        {/* Navigation Buttons - Central & Prominent */}
        <nav className="flex items-center justify-center gap-3">
          <button
            onClick={onRandom}
            className="group flex items-center space-x-2 px-5 py-1.5 rounded-full bg-white border border-neutral-200 text-neutral-800 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300 shadow-sm"
          >
            <Shuffle size={12} className="group-hover:rotate-180 transition-transform duration-500" />
            <span>Random</span>
          </button>

          <div className="w-px h-3 bg-neutral-200"></div>

          <button
            onClick={onUploadClick}
            className="group flex items-center space-x-2 px-5 py-1.5 rounded-full bg-neutral-900 text-white border border-neutral-900 text-[10px] font-bold uppercase tracking-widest hover:bg-[#d32f2f] hover:border-[#d32f2f] transition-all duration-300 shadow-md"
          >
            <Upload size={12} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            <span>Upload</span>
          </button>
        </nav>
      </div>
    </header>
  );
};