import type { EntryClass } from './types';
import { modules } from './curriculum';

const SRC_UKIT_PDF = 'https://owebsite-cdn.ubtrobot.com/resources/file/2024/01/23/507371675754565.pdf';
const SRC_UKIT_AI = 'https://www.ubtrobot.com/en/ai-education/products/ukit-ai';

const tools = (order: number) => {
  const m = modules.find((x) => x.order === order)!;
  return { app: m.app, language: m.language, controller: m.controller };
};

/**
 * Sumber jenjang: sheet "Rencana Kelas". Deskripsi = DRAF hasil riset (docs/research/deskripsi-kelas-perangkat.md),
 * wajib dicek tim KIRA sebelum diubah menjadi 'final'.
 */
export const entryClasses: EntryClass[] = [
  {
    id: 'fantasy-zoo',
    name: 'AI Fantasy Zoo',
    levelKey: 'sd-1-3',
    levelLabel: 'SD 1–3',
    ...tools(1),
    summary: 'Petualangan pertama di dunia robot: anak merakit hewan-hewan robot lalu menghidupkannya dengan coding blok.',
    learn: [
      'Merakit model hewan robot dari kit uKit',
      'Membuat robot bergerak & bersuara dengan coding blok (Blockly)',
      'Mengenal sensor dan logika dasar sebab-akibat',
    ],
    copyStatus: 'draft',
    sources: [SRC_UKIT_PDF, SRC_UKIT_AI],
  },
  {
    id: 'smart-life',
    name: 'AI Smart Life',
    levelKey: 'sd-4-6',
    levelLabel: 'SD 4–6',
    ...tools(3),
    summary: 'Membangun robot yang membantu kehidupan sehari-hari sambil mengenal kecerdasan buatan.',
    learn: [
      'Merakit robot bertema kehidupan & lingkungan sekitar',
      'Memprogram sensor agar robot bisa “merasakan” lingkungannya',
      'Mengenal konsep dasar AI dan pemecahan masalah',
    ],
    copyStatus: 'draft',
    sources: [SRC_UKIT_PDF],
  },
  {
    id: 'magic-world',
    name: 'AI Magic World',
    levelKey: 'smp',
    levelLabel: 'SMP 1–3',
    ...tools(6),
    summary: 'Dari mesin sederhana menuju robot ber-AI: siswa merancang robot dan logika program yang lebih kompleks.',
    learn: [
      'Merancang mekanisme & mesin sederhana',
      'Memprogram robot dengan uCode dan papan uKit',
      'Menerapkan fitur AI pada proyek robot',
    ],
    copyStatus: 'draft',
    sources: [SRC_UKIT_PDF],
  },
  {
    id: 'super-builder',
    name: 'AI Super Builder',
    levelKey: 'sma',
    levelLabel: 'SMA 1–3',
    ...tools(10),
    summary: 'Membuat proyek elektronika nyata dengan mikrokontroler ESP32 dan bahasa C++, siap lanjut ke IoT dan AI.',
    learn: [
      'Merancang rangkaian & simulasi di TinkerCad',
      'Memprogram mikrokontroler ESP32 dengan C++ di Arduino IDE',
      'Membangun proyek elektronika dari ide sampai jadi',
    ],
    copyStatus: 'draft',
    sources: ['https://www.arduino.cc/en/software', 'https://www.tinkercad.com/'],
  },
];
