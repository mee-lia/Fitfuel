export type Gender = 'female' | 'male' | 'other';
export type Goal = 'strength' | 'loss' | 'gain';
export type HeightUnit = 'cm' | 'imperial';
export type WeightUnit = 'kg' | 'lb';

export type Inputs = {
  age: string;
  gender: Gender | '';
  heightUnit: HeightUnit;
  heightCm: string;
  heightFeet: string;
  heightInches: string;
  weightUnit: WeightUnit;
  weight: string;
  goal: Goal | '';
  country: string;
  region: string;
};

export type Calculations = {
  bmr: number;
  maintenance: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ageBand: 'teen' | 'young' | 'adult' | 'mature';
  ageAdjustment: string;
};