export type RootStackParamList = {
  Home: undefined;
  Statistics: undefined;
  MealDetail: { mealId: string };
  MealForm: { mealId?: string };
  Feedback: { withinDiet: boolean };
};
