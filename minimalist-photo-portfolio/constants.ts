import { Photo } from './types';

// Helper to generate specific aspect ratios to demonstrate layout capabilities
const getDiverseSize = (index: number) => {
  const sizes = [
    { w: 900, h: 1600 }, // Tall Vertical (9:16)
    { w: 1600, h: 900 }, // Wide Landscape (16:9)
    { w: 1200, h: 1200 }, // Square (1:1)
    { w: 800, h: 1000 }, // Classic Portrait (4:5)
    { w: 1800, h: 600 }, // Panoramic
    { w: 600, h: 800 },  // Standard Portrait
    { w: 1400, h: 900 }, // Standard Landscape
  ];
  return sizes[index % sizes.length];
};

/**
 * ==========================================
 * HOW TO ADD YOUR OWN PHOTOS (STEP-BY-STEP)
 * ==========================================
 * 
 * 1. Locate your project folder on your computer.
 * 2. Look for the 'public' folder. Inside it, create a new folder called 'photos'.
 * 3. Drag and drop your image files (e.g., 'me_and_cat.jpg') into that 'public/photos' folder.
 * 4. Add them to the list below like this:
 * 
 * {
 *   id: 'my-photo-1',
 *   url: '/photos/me_and_cat.jpg', <--- IMPORTANT: This path must match your file name
 *   note: 'kodak gold 200',
 *   neighbourhood: 'the annex',
 *   city: 'toronto',
 *   createdAt: Date.now(),
 *   status: 'approved',
 *   ...getDiverseSize(0) // or remove this and let it size naturally
 * },
 */

export const INITIAL_PHOTOS: Photo[] = [
  {
    id: '1',
    url: 'https://picsum.photos/900/1600?random=1',
    note: 'concrete void',
    neighbourhood: 'sector 7',
    city: 'toronto',
    location: 'Sector 7',
    createdAt: Date.now() - 100000,
    status: 'approved',
    ...getDiverseSize(0),
  },
  {
    id: '2',
    url: 'https://picsum.photos/1600/900?random=2',
    note: 'horizon line',
    neighbourhood: 'outer rim',
    city: 'mississauga',
    location: 'Outer Rim',
    createdAt: Date.now() - 200000,
    status: 'approved',
    ...getDiverseSize(1),
  },
  {
    id: '3',
    url: 'https://picsum.photos/1200/1200?random=3',
    note: 'structure 01',
    neighbourhood: 'industrial zone',
    city: 'hamilton',
    location: 'Industrial Zone',
    createdAt: Date.now() - 300000,
    status: 'approved',
    ...getDiverseSize(2),
  },
  {
    id: '4',
    url: 'https://picsum.photos/800/1000?random=4',
    note: 'pedestrian',
    neighbourhood: 'crossing',
    city: 'montreal',
    location: 'Crossing',
    createdAt: Date.now() - 400000,
    status: 'approved',
    ...getDiverseSize(3),
  },
  {
    id: '5',
    url: 'https://picsum.photos/1800/600?random=5',
    note: 'wide angle view',
    neighbourhood: 'highway 401',
    city: 'toronto',
    location: 'Highway',
    createdAt: Date.now() - 500000,
    status: 'approved',
    ...getDiverseSize(4),
  },
  {
    id: '6',
    url: 'https://picsum.photos/600/800?random=6',
    note: 'shadow play',
    neighbourhood: 'alley',
    city: 'vancouver',
    location: 'Alley',
    createdAt: Date.now() - 600000,
    status: 'approved',
    ...getDiverseSize(5),
  },
  {
    id: '7',
    url: 'https://picsum.photos/1400/900?random=7',
    note: 'empty hall',
    neighbourhood: 'museum',
    city: 'ottawa',
    location: 'Museum',
    createdAt: Date.now() - 700000,
    status: 'approved',
    ...getDiverseSize(6),
  }
];