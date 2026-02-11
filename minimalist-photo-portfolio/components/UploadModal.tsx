import React, { useCallback, useState } from 'react';
import { X, UploadCloud, Loader2 } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, meta: { note: string; neighbourhood: string; city: string }) => Promise<void>;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Metadata state
  const [note, setNote] = useState('');
  const [neighbourhood, setNeighbourhood] = useState('');
  const [city, setCity] = useState('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }
    
    setIsProcessing(true);
    try {
      await onUpload(file, { note, neighbourhood, city });
      // Reset form
      setNote('');
      setNeighbourhood('');
      setCity('');
      onClose();
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to process image.");
    } finally {
      setIsProcessing(false);
      setIsDragging(false);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    } else {
        setIsDragging(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onUpload, onClose, note, neighbourhood, city]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop - No blur, just dimming */}
      <div 
        className="absolute inset-0 bg-neutral-900/60 transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all animate-fade-in-up">
        <div className="px-6 py-5 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
          <div>
            <h3 className="text-lg font-bold text-neutral-900 tracking-tight lowercase">submit to the zine</h3>
            <p className="text-xs text-neutral-500 mt-0.5 font-medium lowercase">one photo per visit. have fun!</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          {/* Metadata Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1.5">Note</label>
              <textarea 
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="kodak gold 200"
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:bg-white transition-all resize-none lowercase"
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1.5">Neighbourhood</label>
                <input 
                  type="text"
                  value={neighbourhood}
                  onChange={(e) => setNeighbourhood(e.target.value)}
                  placeholder="e.g. kensington"
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:bg-white transition-all lowercase"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1.5">City</label>
                <input 
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. toronto"
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:bg-white transition-all lowercase"
                />
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-neutral-100"></div>

          {/* Dropzone */}
          <div 
            className={`
              relative flex flex-col items-center justify-center w-full h-48
              border-2 border-dashed rounded-xl transition-all duration-200 ease-in-out cursor-pointer
              ${isDragging ? 'border-neutral-800 bg-neutral-50 scale-[1.02]' : 'border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50/50'}
              ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            {isProcessing ? (
               <div className="flex flex-col items-center">
                 <Loader2 className="w-8 h-8 text-neutral-800 animate-spin mb-3" />
                 <p className="text-sm text-neutral-600 font-medium lowercase">processing submission...</p>
               </div>
            ) : (
              <>
                <div className="p-3 bg-neutral-100 rounded-full mb-3 text-neutral-600">
                  <UploadCloud size={24} />
                </div>
                <p className="mb-1 text-sm text-neutral-900 font-medium lowercase">
                  <span className="font-bold underline decoration-neutral-300 underline-offset-2">click to upload</span> or drag and drop
                </p>
                <input 
                  id="file-upload"
                  type="file" 
                  className="hidden"
                  onChange={handleFileInput}
                  accept="image/*"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};