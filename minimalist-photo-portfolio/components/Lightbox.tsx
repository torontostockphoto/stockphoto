import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ photo, onClose }) => {
  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (photo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [photo]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!photo) return null;

  // Format date
  const dateStr = new Date(photo.createdAt).toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  }).toLowerCase();

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      {/* White overlay - No blur, solid white to hide content below but keep header visible via z-index if needed, or opaque enough to read text */}
      <div 
        className="absolute inset-0 bg-white transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 z-50 p-2 text-neutral-400 hover:text-neutral-900 transition-colors duration-200"
        aria-label="Close lightbox"
      >
        <X size={24} />
      </button>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-center max-w-[1800px] mx-auto p-4 md:p-12 pt-48 md:pt-52 animate-fade-in pointer-events-none">
        
        {/* Image Area */}
        <div className="pointer-events-auto flex-1 w-full h-full flex items-center justify-center md:justify-end md:pr-12 lg:pr-24 overflow-hidden">
           <img 
             src={photo.url} 
             alt={photo.note || photo.title || "portfolio image"} 
             className="max-h-[60vh] md:max-h-[75vh] max-w-full object-contain shadow-sm"
           />
        </div>

        {/* Info Area - Right Justified, Lowercase, Grouped */}
        <div className="pointer-events-auto w-full md:w-auto mt-6 md:mt-0 flex flex-col items-center md:items-end text-center md:text-right space-y-8">
          
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-medium text-neutral-900 lowercase tracking-tight">
              {photo.note || photo.title || "untitled"}
            </h2>
            
            {(photo.neighbourhood || photo.city) && (
              <p className="text-sm font-normal text-neutral-500 lowercase">
                {photo.neighbourhood}
                {photo.neighbourhood && photo.city && ", "}
                {photo.city}
              </p>
            )}
            
            <p className="text-xs text-neutral-400 lowercase font-mono pt-1">
              {dateStr}
            </p>
          </div>

          <div>
             <button className="group flex items-center space-x-2 px-6 py-2.5 rounded-full bg-white border border-neutral-200 text-neutral-900 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300 shadow-sm">
               <Download size={12} className="group-hover:translate-y-0.5 transition-transform duration-300" />
               <span>Download</span>
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};