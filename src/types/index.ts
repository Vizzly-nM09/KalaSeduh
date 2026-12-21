import type { ImageSourcePropType } from 'react-native';

export type LocalImageSource = Exclude<ImageSourcePropType, readonly unknown[]>;

export type RecipeCategory =
  | 'Semua'
  | 'Espresso Based'
  | 'Manual Brew'
  | 'Kopi Susu'
  | 'Signature';

export type RecipeCategoryValue = Exclude<RecipeCategory, 'Semua'>;

export type RecipeImageKey =
  | 'kopi-susu-gula-aren'
  | 'v60-japanese-iced'
  | 'iced-americano-long-black'
  | 'spanish-iced-latte'
  | 'orange-espresso-tonic';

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
  category: RecipeCategoryValue;
  flavorNotes: string;
  description: string;
  specs: RecipeSpecs;
  ingredients: Ingredient[];
  steps: string[];
  imageKey?: RecipeImageKey;
  imageUri?: string;
}

export type RecipeInput = Omit<Recipe, 'id'>;

export type GlossaryCategory =
  | 'Semua'
  | 'Istilah Seduh'
  | 'Ukuran Gilingan'
  | 'Konversi Takaran';

export type GlossaryCategoryValue = Exclude<GlossaryCategory, 'Semua'>;

export interface GlossaryItem {
  id: string;
  term: string;
  category: GlossaryCategoryValue;
  definition: string;
}

export type GlossaryInput = Omit<GlossaryItem, 'id'>;
