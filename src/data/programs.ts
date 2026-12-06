import type { Program } from './types';

/** Poin diambil dari feed Instagram 02–04 (teks resmi KIRA). */
export const programs: Program[] = [
  {
    id: 'robotics',
    title: 'Robotics',
    tagline: 'Think. Build. Create.',
    points: ['Mengenal robot dan komponennya', 'Belajar logika dan pemrograman', 'Merancang dan membangun proyek robot'],
    availability: 'available',
    icon: 'robot',
  },
  {
    id: 'drone',
    title: 'Drone',
    tagline: 'Explore Beyond Limits.',
    points: [
      'Pengenalan teknologi dan dasar kerja drone',
      'Belajar pengendalian drone (drone flying)',
      'Keselamatan penerbangan (safety)',
      'Praktik terbang secara langsung',
    ],
    availability: 'coming-soon',
    icon: 'drone',
  },
  {
    id: 'ai',
    title: 'AI & Agentic AI',
    tagline: 'Imagine. Explore. Innovate.',
    points: [
      'Mengenal kecerdasan buatan (Artificial Intelligence)',
      'Memahami cara kerja AI dalam kehidupan sehari-hari',
      'Eksplorasi berbagai penggunaan AI',
      'Membuat proyek sederhana berbasis AI',
    ],
    availability: 'coming-soon',
    icon: 'ai',
  },
];
