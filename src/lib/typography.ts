import type { Size } from '@/types';

const SIZE_CLASSES: Record<Size, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base', // Pas 'text-md' : n'existe pas dans Tailwind
  lg: 'text-lg',
};

export function sizeClass(size: Size): string {
  return SIZE_CLASSES[size];
}
