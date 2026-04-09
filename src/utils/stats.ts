import type { Meal } from '../types/meal';

function mealSortKey(m: Meal): string {
  return `${m.date}T${m.time}:00`;
}

export function computeStats(meals: Meal[]) {
  const total = meals.length;
  const within = meals.filter((m) => m.withinDiet).length;
  const outside = total - within;
  const percentWithin = total === 0 ? 0 : (within / total) * 100;
  const percentOutside = total === 0 ? 0 : (outside / total) * 100;

  const sorted = [...meals].sort((a, b) =>
    mealSortKey(a).localeCompare(mealSortKey(b)),
  );

  let bestStreak = 0;
  let current = 0;
  for (const m of sorted) {
    if (m.withinDiet) {
      current += 1;
      bestStreak = Math.max(bestStreak, current);
    } else {
      current = 0;
    }
  }

  return {
    total,
    within,
    outside,
    percentWithin,
    percentOutside,
    bestStreak,
  };
}

export function formatSectionDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}.${m}.${y.slice(-2)}`;
}

export function groupMealsByDate(meals: Meal[]): { title: string; data: Meal[] }[] {
  const byDate = new Map<string, Meal[]>();
  for (const meal of meals) {
    const list = byDate.get(meal.date) ?? [];
    list.push(meal);
    byDate.set(meal.date, list);
  }
  const dates = [...byDate.keys()].sort((a, b) => b.localeCompare(a));
  return dates.map((date) => {
    const data = [...(byDate.get(date) ?? [])].sort((a, b) => a.time.localeCompare(b.time));
    return { title: formatSectionDate(date), data };
  });
}
