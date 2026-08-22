import type { Calculations, Inputs } from './types';

export function calculateNutrition(inputs: Inputs): Calculations {
  const age = Number(inputs.age);
  const weightKg = inputs.weightUnit === 'kg' ? Number(inputs.weight) : Number(inputs.weight) * 0.453592;
  const heightCm = inputs.heightUnit === 'cm'
    ? Number(inputs.heightCm)
    : (Number(inputs.heightFeet) * 30.48) + (Number(inputs.heightInches || 0) * 2.54);
  const genderConstant = inputs.gender === 'male' ? 5 : inputs.gender === 'female' ? -161 : -78;
  const bmr = Math.round((10 * weightKg) + (6.25 * heightCm) - (5 * age) + genderConstant);
  const ageBand = age < 20 ? 'teen' : age < 30 ? 'young' : age <= 50 ? 'adult' : 'mature';
  const ageEnergyAdjustment = ageBand === 'teen' ? 250 : ageBand === 'young' ? 100 : ageBand === 'mature' ? -100 : 0;
  const baseMaintenance = Math.round(bmr * 1.35);
  const maintenance = baseMaintenance + ageEnergyAdjustment;
  const goalAdjustment = ageBand === 'teen'
    ? inputs.goal === 'loss' ? -150 : inputs.goal === 'gain' ? 350 : 300
    : ageBand === 'mature'
      ? inputs.goal === 'loss' ? -250 : inputs.goal === 'gain' ? 250 : 150
      : inputs.goal === 'loss' ? -350 : inputs.goal === 'gain' ? 300 : 250;
  const minimumCalories = ageBand === 'teen' ? 1800 : 1400;
  const calories = Math.max(minimumCalories, Math.round((maintenance + goalAdjustment) / 10) * 10);
  const proteinFactor = ageBand === 'mature'
    ? inputs.goal === 'strength' ? 1.9 : inputs.goal === 'loss' ? 1.8 : 1.6
    : ageBand === 'teen'
      ? inputs.goal === 'strength' ? 1.7 : inputs.goal === 'loss' ? 1.6 : 1.5
      : inputs.goal === 'strength' ? 1.6 : inputs.goal === 'loss' ? 1.5 : 1.3;
  const protein = Math.round(weightKg * proteinFactor);
  const carbs = Math.round((calories * (inputs.goal === 'strength' ? 0.48 : 0.45)) / 4);
  const fat = Math.round((calories - (protein * 4) - (carbs * 4)) / 9);
  const ageAdjustment = ageBand === 'teen'
    ? 'Growth years get a higher energy floor and a smaller deficit.'
    : ageBand === 'young'
      ? 'Your twenties get a modest energy lift to support an active baseline.'
      : ageBand === 'adult'
        ? 'This range stays maintenance-focused, with a measured goal adjustment.'
        : 'A gentler deficit and higher protein per kg help protect muscle after 50.';
  return { bmr, maintenance, calories, protein, carbs, fat: Math.max(35, fat), ageBand, ageAdjustment };
}

export function poundsToKg(value: string) {
  return Number(value) * 0.453592;
}