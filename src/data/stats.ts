import type { Stat } from './types';
import { modules } from './curriculum';
import { entryClasses } from './classes';
import { programs } from './programs';

export const stats: Stat[] = [
  { value: modules.length, label: 'modul robotics' },
  { value: entryClasses.length, label: 'jenjang kelas' },
  { value: programs.length, label: 'program unggulan' },
];
