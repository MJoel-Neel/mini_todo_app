export type Priority = 'High' | 'Low' | 'Mid';

export interface Task {
  id: number;
  priority: Priority;
  title: string;
  content: string;
  createdAt: string;
  completed: boolean;
}

export interface Settings {
  font: Font;
  size: Size;
}

export type Font =
  | 'sans'
  | 'serif'
  | 'mono'
  | 'inter'
  | 'roboto'
  | 'poppins'
  | 'nunito'
  | 'plus-jakarta'
  | 'outfit'
  | 'merriweather'
  | 'playfair'
  | 'lora'
  | 'cormorant'
  | 'jetbrains'
  | 'fira-code'
  | 'space-grotesk'
  | 'dm-sans'
  | 'lexend';

export type Theme = 'light' | 'dark';
export type Size = 'xs' | 'sm' | 'md' | 'lg';
