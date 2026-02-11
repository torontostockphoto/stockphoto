export type PhotoStatus = 'approved' | 'pending' | 'rejected';

export interface Photo {
  id: string;
  url: string;
  title?: string;
  location?: string;
  note?: string;
  neighbourhood?: string;
  city?: string;
  createdAt: number;
  width?: number;
  height?: number;
  status: PhotoStatus;
}

export type PhotoContextType = {
  photos: Photo[];
  addPhoto: (file: File) => Promise<void>;
  selectedPhoto: Photo | null;
  setSelectedPhoto: (photo: Photo | null) => void;
  openRandomPhoto: () => void;
};