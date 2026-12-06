import { test, expect } from 'vitest';
import { modules, stages } from '../../src/data/curriculum';
import { entryClasses } from '../../src/data/classes';
import { programs } from '../../src/data/programs';
import { devices } from '../../src/data/devices';
import { faq } from '../../src/data/faq';
import { stats } from '../../src/data/stats';

test('kurikulum robotics 17 modul, urutan 1..17', () => {
  expect(modules).toHaveLength(17);
  expect(modules.map((m) => m.order)).toEqual(Array.from({ length: 17 }, (_, i) => i + 1));
  expect(modules[0].name).toBe('Fantasy Zoo');
  expect(modules[16].name).toBe('Deep Learning 2');
});

test('5 tahap mencakup setiap modul tepat sekali', () => {
  const all = stages.flatMap((s) => s.moduleOrders).sort((a, b) => a - b);
  expect(all).toEqual(modules.map((m) => m.order));
  expect(stages.map((s) => s.id)).toEqual(['blockly', 'ucode', 'arduino', 'iot', 'python-ai']);
});

test('4 kelas pintu masuk sesuai Rencana Kelas', () => {
  expect(entryClasses.map((c) => [c.name, c.levelLabel])).toEqual([
    ['AI Fantasy Zoo', 'SD 1–3'],
    ['AI Smart Life', 'SD 4–6'],
    ['AI Magic World', 'SMP 1–3'],
    ['AI Super Builder', 'SMA 1–3'],
  ]);
});

test('kelas SMA memakai perangkat dari modul Super Builder', () => {
  const sma = entryClasses.find((c) => c.levelKey === 'sma')!;
  expect([sma.app, sma.language, sma.controller]).toEqual(['Arduino IDE + TinkerCad', 'C++', 'ESP32']);
});

test('deskripsi hasil riset bertanda draft', () => {
  // agentic-ai memakai poin resmi feed 04, bukan hasil riset
  for (const c of [...entryClasses, ...devices.filter((d) => d.id !== 'agentic-ai')]) {
    expect(c.copyStatus).toBe('draft');
    expect(c.learn.length).toBeGreaterThanOrEqual(2);
  }
});

test('drone, AI, UGOT, LiteBee, agentic AI ditandai segera hadir', () => {
  expect(programs.find((p) => p.id === 'robotics')!.availability).toBe('available');
  expect(programs.find((p) => p.id === 'drone')!.availability).toBe('coming-soon');
  expect(programs.find((p) => p.id === 'ai')!.availability).toBe('coming-soon');
  expect(devices.filter((d) => d.availability === 'coming-soon').map((d) => d.id).sort()).toEqual([
    'agentic-ai',
    'litebee',
    'ugot',
  ]);
});

test('FAQ berisi 6 pertanyaan termasuk cara daftar via Instagram', () => {
  expect(faq).toHaveLength(6);
  expect(faq.some((f) => /instagram/i.test(f.a))).toBe(true);
});

test('angka count-up diturunkan dari data', () => {
  expect(stats).toEqual([
    { value: 17, label: 'modul robotics' },
    { value: 4, label: 'jenjang kelas' },
    { value: 3, label: 'program unggulan' },
  ]);
});
