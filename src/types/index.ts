import type { ImageSourcePropType } from 'react-native';

export type RecipeCategory =
  | 'Semua'
  | 'Espresso Based'
  | 'Manual Brew'
  | 'Kopi Susu'
  | 'Signature';

export interface Ingredient {
  name: string;
  amount: string;
}

export interface RecipeSpecs {
  coffeeWeight: string;
  temperature: string;
  grindSize: string;
  totalVolume: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: Exclude<RecipeCategory, 'Semua'>;
  flavorNotes: string;
  description: string;
  image: ImageSourcePropType;
  specs: RecipeSpecs;
  ingredients: Ingredient[];
  steps: string[];
}

export type GlossaryCategory =
  | 'Semua'
  | 'Istilah Seduh'
  | 'Ukuran Gilingan'
  | 'Konversi Takaran';

export interface GlossaryItem {
  id: string;
  term: string;
  category: Exclude<GlossaryCategory, 'Semua'>;
  definition: string;
}

