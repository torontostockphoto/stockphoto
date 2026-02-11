import React from 'react';
import { Check, X } from 'lucide-react';
import { Photo } from '../types';

interface PhotoGridProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  isAdmin: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const PhotoGrid: React.FC<PhotoGridProps> = ({ 
  photos, 
  onPhotoClick, 
  isAdmin,
  onApprove,
  onReject
}) => {
  return (
    <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 
        Tailwind CSS Columns for Masonry Layout 
        Gap-4 (1rem) creates a tight, gallery-like feel.
      */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {photos.map((photo) => (
          <div 
            key={photo.id} 
            className="break-inside-avoid mb-4 relative group"
          >
            <div 
              className={`
                relative w-full
                ${photo.status === 'pending' ? 'opacity-50' : ''}
              `}
            >
              {/* Image */}
              <img 
                src={photo.url} 
                alt={photo.title}
                loading="lazy"
                onClick={() => onPhotoClick(photo)}
                className="w-full h-auto block bg-neutral-50 cursor-zoom-in transition-opacity duration-500 hover:opacity-90"
                style={{
                  // Ensure aspect ratio is respected if known, otherwise auto
                  aspectRatio: photo.width && photo.height ? `${photo.width}/${photo.height}` : 'auto'
                }}
              />
              
              {/* Admin Overlay - Minimalist */}
              {isAdmin && photo.status === 'pending' && (
                <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center p-4">
                  <span className="text-xs font-mono text-neutral-500 mb-4 uppercase tracking-widest">Review</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onReject(photo.id); }}
                      className="p-3 text-neutral-400 hover:text-red-600 transition-colors"
                      title="Reject"
                    >
                      <X size={20} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onApprove(photo.id); }}
                      className="p-3 text-neutral-400 hover:text-green-600 transition-colors"
                      title="Approve"
                    >
                      <Check size={20} />
                    </button>
                  </div>
                </div>
              )}

              {/* Minimal Info Overlay on Hover (Approved only) */}
              {photo.status === 'approved' && (
                <div 
                  className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                >
                  <p className="text-[10px] text-neutral-500 bg-white/90 inline-block px-1.5 py-0.5">
                    {photo.title || "untitled"}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {photos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-40 text-neutral-300">
          <p className="text-sm font-mono tracking-widest lowercase">void</p>
        </div>
      )}
    </div>
  );
};