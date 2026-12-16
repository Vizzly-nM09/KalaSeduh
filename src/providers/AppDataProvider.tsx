import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import { GLOSSARY_DATA } from '@/data/glossary';
import { RECIPES_DATA } from '@/data/recipes';
import { deleteRecipeImage } from '@/storage/imageStorage';
import {
  loadGlossary,
  loadRecipes,
  saveGlossary,
  saveRecipes,
} from '@/storage/localStore';
import type { GlossaryItem, Recipe } from '@/types';

export interface AppDataContextValue {
  recipes: Recipe[];
  glossary: GlossaryItem[];
  isLoading: boolean;
  loadError: boolean;
  saveRecipe: (recipe: Recipe) => Promise<void>;
  deleteRecipe: (id: string) => Promise<void>;
  saveGlossaryItem: (item: GlossaryItem) => Promise<void>;
  deleteGlossaryItem: (id: string) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export function AppDataProvider({ children }: PropsWithChildren) {
  const [recipes, setRecipes] = useState<Recipe[]>(() => [...RECIPES_DATA]);
  const [glossary, setGlossary] = useState<GlossaryItem[]>(() => [...GLOSSARY_DATA]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const recipesLoadFailed = useRef(false);
  const glossaryLoadFailed = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [recipeResult, glossaryResult] = await Promise.allSettled([
        loadRecipes(),
        loadGlossary(),
      ]);

      if (cancelled) {
        return;
      }

      if (recipeResult.status === 'fulfilled') {
        setRecipes(recipeResult.value);
      } else {
        recipesLoadFailed.current = true;
      }

      if (glossaryResult.status === 'fulfilled') {
        setGlossary(glossaryResult.value);
      } else {
        glossaryLoadFailed.current = true;
      }

      setLoadError(
        recipeResult.status === 'rejected' || glossaryResult.status === 'rejected'
      );
      setIsLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  async function saveRecipe(recipe: Recipe) {
    if (recipesLoadFailed.current) {
      throw new Error('Data racikan gagal dimuat. Mulai ulang aplikasi sebelum menyimpan.');
    }

    const exists = recipes.some((item) => item.id === recipe.id);
    const next = exists
      ? recipes.map((item) => (item.id === recipe.id ? recipe : item))
      : [recipe, ...recipes];

    await saveRecipes(next);
    setRecipes(next);
  }

  async function deleteRecipe(id: string) {
    if (recipesLoadFailed.current) {
      throw new Error('Data racikan gagal dimuat. Mulai ulang aplikasi sebelum menghapus.');
    }

    const target = recipes.find((item) => item.id === id);
    const next = recipes.filter((item) => item.id !== id);

    await saveRecipes(next);
    setRecipes(next);

    if (target?.imageUri) {
      void deleteRecipeImage(target.imageUri).catch(() => {});
    }
  }

  async function saveGlossaryItem(item: GlossaryItem) {
    if (glossaryLoadFailed.current) {
      throw new Error('Data istilah gagal dimuat. Mulai ulang aplikasi sebelum menyimpan.');
    }

    const exists = glossary.some((entry) => entry.id === item.id);
    const next = exists
      ? glossary.map((entry) => (entry.id === item.id ? item : entry))
      : [item, ...glossary];

    await saveGlossary(next);
    setGlossary(next);
  }

  async function deleteGlossaryItem(id: string) {
    if (glossaryLoadFailed.current) {
      throw new Error('Data istilah gagal dimuat. Mulai ulang aplikasi sebelum menghapus.');
    }

    const next = glossary.filter((entry) => entry.id !== id);

    await saveGlossary(next);
    setGlossary(next);
  }

  return (
    <AppDataContext.Provider
      value={{
        recipes,
        glossary,
        isLoading,
        loadError,
        saveRecipe,
        deleteRecipe,
        saveGlossaryItem,
        deleteGlossaryItem,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error('useAppData must be used inside AppDataProvider');
  }

  return context;
}
