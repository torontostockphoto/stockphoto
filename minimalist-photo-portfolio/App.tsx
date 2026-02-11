import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { PhotoGrid } from './components/PhotoGrid';
import { Lightbox } from './components/Lightbox';
import { UploadModal } from './components/UploadModal';
import { INITIAL_PHOTOS } from './constants';
import { Photo, PhotoStatus } from './types';

const STORAGE_KEY = 'tsp_portfolio_photos';

function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Initialize data
  useEffect(() => {
    const loadPhotos = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setPhotos([...parsed, ...INITIAL_PHOTOS]);
        } else {
          setPhotos(INITIAL_PHOTOS);
        }
      } catch (e) {
        console.error("Failed to load photos from storage", e);
        setPhotos(INITIAL_PHOTOS);
      }
    };
    loadPhotos();
  }, []);

  const saveToStorage = (updatedPhotos: Photo[]) => {
    // Filter out INITIAL_PHOTOS based on ID
    const userUploads = updatedPhotos.filter(p => !INITIAL_PHOTOS.find(ip => ip.id === p.id));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userUploads));
    } catch (e) {
      console.error("Storage error", e);
    }
  };

  const handleUpload = async (file: File, meta: { note: string; neighbourhood: string; city: string }) => {
    // Create an image element to get dimensions
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    
    img.onload = () => {
      const newPhoto: Photo = {
        id: Date.now().toString(),
        url: objectUrl, 
        title: file.name.split('.')[0].toLowerCase(),
        note: meta.note,
        neighbourhood: meta.neighbourhood,
        city: meta.city,
        location: meta.city, // Fallback for older components if needed
        createdAt: Date.now(),
        status: 'pending',
        width: img.width,
        height: img.height
      };
      
      // Convert to base64 for storage persistence
      const reader = new FileReader();
      reader.onload = (e) => {
        if(e.target?.result) {
            newPhoto.url = e.target.result as string;
            setPhotos((prev) => {
                const updated = [newPhoto, ...prev];
                saveToStorage(updated);
                return updated;
            });
        }
      }
      reader.readAsDataURL(file);
    };
    
    img.src = objectUrl;
    
    return Promise.resolve();
  };

  const updatePhotoStatus = (id: string, status: PhotoStatus) => {
    setPhotos(prev => {
      const updated = prev.map(p => 
        p.id === id ? { ...p, status } : p
      );
      saveToStorage(updated);
      return updated;
    });
  };

  const openRandomPhoto = useCallback(() => {
    const approvedPhotos = photos.filter(p => p.status === 'approved');
    if (approvedPhotos.length === 0) return;
    const randomIndex = Math.floor(Math.random() * approvedPhotos.length);
    setSelectedPhoto(approvedPhotos[randomIndex]);
  }, [photos]);

  const handleHomeClick = useCallback(() => {
    setSelectedPhoto(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const visiblePhotos = photos.filter(p => {
    if (isAdmin) {
      return p.status === 'approved' || p.status === 'pending';
    }
    return p.status === 'approved';
  });

  const pendingCount = photos.filter(p => p.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 font-sans">
      <Header 
        onHomeClick={handleHomeClick}
        onRandom={openRandomPhoto} 
        onUploadClick={() => setIsUploadModalOpen(true)} 
        isAdmin={isAdmin}
        onToggleAdmin={() => setIsAdmin(!isAdmin)}
        pendingCount={pendingCount}
      />
      
      <main className="flex-grow">
        {/* Subtle notifications */}
        {isAdmin && pendingCount > 0 && (
            <div className="fixed bottom-4 right-4 bg-red-500 text-white text-[10px] px-2 py-1 z-30 font-mono uppercase">
                {pendingCount} Pending Approval
            </div>
        )}
        
        <PhotoGrid 
          photos={visiblePhotos} 
          onPhotoClick={setSelectedPhoto} 
          isAdmin={isAdmin}
          onApprove={(id) => updatePhotoStatus(id, 'approved')}
          onReject={(id) => updatePhotoStatus(id, 'rejected')}
        />
      </main>

      <footer className="py-12 flex justify-center">
        <p className="text-[10px] text-neutral-300 font-mono">
            stock photo © {new Date().getFullYear()}
        </p>
      </footer>

      <Lightbox 
        photo={selectedPhoto} 
        onClose={() => setSelectedPhoto(null)} 
      />

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        onUpload={handleUpload} 
      />
    </div>
  );
}

export default App;