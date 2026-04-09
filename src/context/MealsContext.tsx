import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import type { Meal } from '../types/meal';
import * as storage from '../storage/mealsStorage';
import { computeStats } from '../utils/stats';

type Action =
  | { type: 'SET'; payload: Meal[] }
  | { type: 'ADD'; payload: Meal }
  | { type: 'UPDATE'; payload: Meal }
  | { type: 'REMOVE'; payload: string };

function mealsReducer(state: Meal[], action: Action): Meal[] {
  switch (action.type) {
    case 'SET':
      return [...action.payload];
    case 'ADD':
      return [...state, action.payload];
    case 'UPDATE':
      return state.map((m) => (m.id === action.payload.id ? { ...action.payload } : m));
    case 'REMOVE':
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
}

type MealsContextValue = {
  meals: Meal[];
  hydrated: boolean;
  addMeal: (meal: Meal) => void;
  updateMeal: (meal: Meal) => void;
  removeMeal: (id: string) => void;
  getMealById: (id: string) => Meal | undefined;
  stats: ReturnType<typeof computeStats>;
};

const MealsContext = createContext<MealsContextValue | null>(null);

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function MealsProvider({ children }: { children: React.ReactNode }) {
  const [meals, dispatch] = useReducer(mealsReducer, []);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const loaded = await storage.loadMeals();
      if (alive) {
        dispatch({ type: 'SET', payload: loaded });
        setHydrated(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void storage.saveMeals(meals);
  }, [meals, hydrated]);

  const addMeal = useCallback((meal: Meal) => {
    const withId: Meal = { ...meal, id: meal.id || newId() };
    dispatch({ type: 'ADD', payload: withId });
  }, []);

  const updateMeal = useCallback((meal: Meal) => {
    dispatch({ type: 'UPDATE', payload: { ...meal } });
  }, []);

  const removeMeal = useCallback((id: string) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const getMealById = useCallback(
    (id: string) => meals.find((m) => m.id === id),
    [meals],
  );

  const stats = useMemo(() => computeStats(meals), [meals]);

  const value = useMemo(
    () => ({
      meals,
      hydrated,
      addMeal,
      updateMeal,
      removeMeal,
      getMealById,
      stats,
    }),
    [meals, hydrated, addMeal, updateMeal, removeMeal, getMealById, stats],
  );

  return <MealsContext.Provider value={value}>{children}</MealsContext.Provider>;
}

export function useMeals(): MealsContextValue {
  const ctx = useContext(MealsContext);
  if (!ctx) throw new Error('useMeals must be used within MealsProvider');
  return ctx;
}
