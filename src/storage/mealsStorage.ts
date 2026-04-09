import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Meal } from '../types/meal';

const STORAGE_KEY = '@daily_diet_meals_v1';

export async function loadMeals(): Promise<Meal[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Meal[]) : [];
  } catch {
    return [];
  }
}

export async function saveMeals(meals: Meal[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(meals));
}
