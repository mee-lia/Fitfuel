import { Check, Coffee, Cookie, Moon, Sun, Utensils } from 'lucide-react';
import type { Calculations, Goal, Inputs } from './types';
import { goals, locationOverrides, sampleDays } from './data';

type Props = { inputs: Inputs; calculations: Calculations };

const mealIcons = [Coffee, Sun, Moon, Cookie];
const proteinRatios = [.25, .3, .35, .1];
const carbRatios = [.27, .3, .28, .15];

export function StepMeals({ inputs, calculations }: Props) {
  const country = inputs.country;
  const region = country ? (Object.keys(sampleDays).find((item) => item === getRegion(country)) ?? 'North America') : 'North America';
  const chosen = (inputs.goal || 'strength') as Goal;
  const meals = locationOverrides[`${country}:${inputs.region}`]?.[chosen] ?? sampleDays[region][chosen];
  const goalLabel = goals.find((item) => item.id === chosen)?.label.toLowerCase() ?? 'your goal';
  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] border bg-[hsl(var(--secondary)/.38)] p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.17em] text-[hsl(var(--primary))]">A day that fits</p>
            <h2 data-testid="text-meal-plan-title" className="mt-2 max-w-lg font-serif text-3xl leading-tight">Familiar food, pointed toward {goalLabel}.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">This is a starter rhythm for {inputs.region}, {inputs.country}. Swap freely — consistency beats culinary perfection.</p>
          </div>
          <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-[hsl(var(--card))] text-[hsl(var(--primary))] shadow-sm sm:grid"><Utensils size={22} /></span>
        </div>
      </section>
      <div className="grid gap-3">
        {meals.map((meal, index) => {
          const Icon = mealIcons[index];
          const protein = Math.round(calculations.protein * proteinRatios[index]);
          const carbs = Math.round(calculations.carbs * carbRatios[index]);
          return (
            <article key={meal.title} data-testid={`card-meal-${index}`} className="group rounded-3xl border bg-[hsl(var(--card))] p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_hsl(164_26%_16%/.06)] sm:p-6">
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[hsl(var(--muted))] text-[hsl(var(--primary))]"><Icon size={20} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[.17em] text-[hsl(var(--muted-foreground))]">{['Breakfast', 'Lunch', 'Dinner', 'Snack'][index]}</p>
                      <h3 data-testid={`text-meal-name-${index}`} className="mt-1 text-lg font-bold">{meal.title}</h3>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-[hsl(var(--primary))]"><Check size={14} /> on target</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{meal.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span data-testid={`text-meal-protein-${index}`} className="rounded-full bg-[hsl(var(--primary)/.1)] px-3 py-1.5 font-mono text-[11px] font-bold text-[hsl(var(--primary))]">~{protein}g protein</span>
                    <span data-testid={`text-meal-carbs-${index}`} className="rounded-full bg-[hsl(var(--accent)/.1)] px-3 py-1.5 font-mono text-[11px] font-bold text-[hsl(var(--accent))]">~{carbs}g carbs</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="flex items-start gap-3 rounded-2xl border border-dashed bg-[hsl(var(--card)/.55)] p-4 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
        <span className="mt-0.5 text-[hsl(var(--primary))]"><Check size={16} /></span>
        The four meals add up to approximately your {calculations.protein}g protein and {calculations.carbs}g carbohydrate targets. Portion sizes are intentionally flexible.
      </div>
    </div>
  );
}

function getRegion(country: string) {
  if (['United States', 'Canada'].includes(country)) return 'North America';
  if (['Mexico', 'Brazil'].includes(country)) return 'Latin America';
  if (['United Kingdom', 'France', 'Germany', 'Spain'].includes(country)) return 'Europe';
  if (['India', 'Pakistan'].includes(country)) return 'South Asia';
  if (['Japan', 'South Korea', 'China'].includes(country)) return 'East Asia';
  if (['United Arab Emirates', 'South Africa'].includes(country)) return 'Middle East & Africa';
  return 'Oceania';
}