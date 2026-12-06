import type { Module, Stage } from './types';

/** Sumber: referensi/Files/Kurikulum Kira.xlsx, sheet "Kurikulum" (17 modul; nomor 7 di Excel hanya salah ketik). */
export const modules: Module[] = [
  { order: 1, name: 'Fantasy Zoo', app: 'uKit EDU', language: 'Blockly', controller: 'uKit Control Box' },
  { order: 2, name: 'uKit Advanced', app: 'uKit EDU', language: 'Blockly', controller: 'uKit Control Box' },
  { order: 3, name: 'Smart Life', app: 'uKit EDU', language: 'Blockly', controller: 'uKit Control Box' },
  { order: 4, name: 'Adv. Smart Life', app: 'uKit EDU', language: 'Blockly', controller: 'uKit Control Box' },
  { order: 5, name: 'Super Assistant', app: 'uCode / uCode4 (Stage)', language: 'Blockly', controller: 'uKit Board' },
  { order: 6, name: 'Magic World', app: 'uCode / uCode4 (Stage)', language: 'Blockly', controller: 'uKit Board' },
  { order: 7, name: 'Transformer Workshop', app: 'uCode / uCode4 (Burning)', language: 'Blockly', controller: 'uKit Board' },
  { order: 8, name: 'Robot Explorer', app: 'Pythaverse', language: 'Blockly + C++', controller: 'Arduino Nano' },
  { order: 9, name: 'Super Engineer', app: 'Arduino IDE + uCode (Rakit)', language: 'C++', controller: 'uKit Board' },
  { order: 10, name: 'Super Builder', app: 'Arduino IDE + TinkerCad', language: 'C++', controller: 'ESP32' },
  { order: 11, name: 'AI Connected World', app: 'Arduino IDE + Blynk', language: 'C++', controller: 'ESP32', note: 'IoT' },
  { order: 12, name: 'AI Future Town', app: 'MIT App Inventor', language: 'Blockly MIT App Inventor', controller: 'ESP32' },
  { order: 13, name: 'Super Designer', app: 'Google Colab / VS Code', language: 'Python', controller: '-' },
  { order: 14, name: 'Supervised Learning', app: 'Google Colab / VS Code', language: 'Python', controller: '-' },
  { order: 15, name: 'Unsupervised Learning', app: 'Google Colab / VS Code', language: 'Python', controller: '-' },
  { order: 16, name: 'Deep Learning 1', app: 'Google Colab / VS Code', language: 'Python', controller: '-' },
  { order: 17, name: 'Deep Learning 2', app: 'Google Colab / VS Code', language: 'Python', controller: '-' },
];

export const stages: Stage[] = [
  { id: 'blockly', title: 'Merakit & Coding Blok', tools: 'uKit EDU · Blockly', moduleOrders: [1, 2, 3, 4] },
  { id: 'ucode', title: 'Robot Pintar', tools: 'uCode · uKit Board', moduleOrders: [5, 6, 7] },
  { id: 'arduino', title: 'Elektronika & C++', tools: 'Arduino · C++', moduleOrders: [8, 9, 10] },
  { id: 'iot', title: 'Internet of Things', tools: 'ESP32 · Blynk · App Inventor', moduleOrders: [11, 12] },
  { id: 'python-ai', title: 'Python & Kecerdasan Buatan', tools: 'Python · Machine Learning · Deep Learning', moduleOrders: [13, 14, 15, 16, 17] },
];
