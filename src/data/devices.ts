import type { Device } from './types';

export const devices: Device[] = [
  {
    id: 'ukit',
    name: 'uKit',
    kind: 'Kit robot edukasi UBTECH',
    blurb: 'Kit robot modular untuk merakit beragam model robot lalu memprogramnya, dari coding blok hingga Python.',
    learn: ['Merakit & memprogram robot', 'Coding blok hingga bahasa teks', 'Sensor, motor, dan logika'],
    availability: 'available',
    copyStatus: 'draft',
    sources: ['https://www.ubtrobot.com/en/ai-education/products/ukit-ai', 'https://www.ubtrobot.com/en/ai-education/products/ukit-explore'],
  },
  {
    id: 'ugot',
    name: 'UGOT',
    kind: 'Robot AI modular UBTECH',
    blurb: 'Satu kit untuk membangun berbagai robot ber-AI — mobil, robot berkaki, hingga robot penyeimbang — dengan kamera dan pengenalan gambar.',
    learn: ['Membangun robot dengan kamera & visi komputer', 'Coding blok dan Python', 'Pengenalan objek, wajah, dan gerakan'],
    availability: 'coming-soon',
    copyStatus: 'draft',
    sources: ['https://ubtrobot.com/aiEducation/products/ugot', 'https://www.hackster.io/news/ubtech-s-ugot-is-a-seven-in-one-kit-for-building-ai-assisted-educational-robots-88121802d1e8'],
  },
  {
    id: 'litebee',
    name: 'LiteBee',
    kind: 'Drone edukasi yang bisa diprogram',
    blurb: 'Drone kecil yang aman untuk belajar menerbangkan dan memprogram drone, termasuk terbang formasi.',
    learn: ['Menerbangkan drone dengan aman', 'Memprogram drone dengan coding blok & Python', 'Misi dan formasi terbang'],
    availability: 'coming-soon',
    copyStatus: 'draft',
    sources: ['https://www.robotshop.com/products/steam-educational-drone-litebee-wing-v2', 'https://stemfinity.com/collections/litebee'],
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    kind: 'Program AI KIRA',
    blurb: 'Program kecerdasan buatan dari KIRA. Detail kelas segera diumumkan.',
    learn: ['Mengenal kecerdasan buatan (Artificial Intelligence)', 'Membuat proyek sederhana berbasis AI'],
    availability: 'coming-soon',
    copyStatus: 'final',
    sources: [],
  },
];
