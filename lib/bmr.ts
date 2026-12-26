/** Mifflin-St Jeor BMR + TDEE math. */

export type Sex = "male" | "female";

export interface ActivityLevel {
  id: string;
  label: string;
  description: string;
  multiplier: number;
}

export const ACTIVITY_LEVELS: ActivityLevel[] = [
  { id: "sedentary", label: "Sedentary", description: "Little or no exercise, desk job", multiplier: 1.2 },
  { id: "light", label: "Lightly active", description: "Light exercise 1–3 days/week", multiplier: 1.375 },
  { id: "moderate", label: "Moderately active", description: "Moderate exercise 3–5 days/week", multiplier: 1.55 },
  { id: "active", label: "Very active", description: "Hard exercise 6–7 days/week", multiplier: 1.725 },
  { id: "extra", label: "Extra active", description: "Physical job or training twice daily", multiplier: 1.9 },
];

/**
 * Mifflin-St Jeor basal metabolic rate (kcal/day):
 * male:   10*w + 6.25*h − 5*a + 5
 * female: 10*w + 6.25*h − 5*a − 161
 */
export function mifflinStJeor(
  weightKg: number,
  heightCm: number,
  ageYears: number,
  sex: Sex
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * ageYears;
  return base + (sex === "male" ? 5 : -161);
}

export function tdee(bmr: number, multiplier: number): number {
  return bmr * multiplier;
}

export interface CalorieTargets {
  lose: number;
  maintain: number;
  gain: number;
}

/** Rough daily targets: −500 kcal to lose, maintenance, +300 kcal to gain. */
export function calorieTargets(tdeeValue: number): CalorieTargets {
  return {
    lose: tdeeValue - 500,
    maintain: tdeeValue,
    gain: tdeeValue + 300,
  };
}
