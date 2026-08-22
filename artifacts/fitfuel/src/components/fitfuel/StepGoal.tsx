import { Check, Dumbbell, Flame, TrendingUp } from 'lucide-react';
import type { Goal, Inputs } from './types';
import { goals } from './data';

type Props = { inputs: Inputs; errors: Record<string, string>; update: (patch: Partial<Inputs>) => void };

const icons = { strength: Dumbbell, loss: Flame, gain: TrendingUp };

export function StepGoal({ inputs, errors, update }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {goals.map((goal) => {
          const Icon = icons[goal.id];
          const selected = inputs.goal === goal.id;
          return (
            <button
              type="button"
              key={goal.id}
              data-testid={`button-goal-${goal.id}`}
              aria-pressed={selected}
              onClick={() => update({ goal: goal.id as Goal })}
              className={`group relative flex items-start gap-4 rounded-3xl border p-5 text-left transition-all duration-300 sm:p-6 ${selected ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/.09)] shadow-[0_16px_30px_hsl(163_48%_36%/.14)]' : 'bg-[hsl(var(--card))] hover:-translate-y-0.5 hover:border-[hsl(var(--primary)/.4)] hover:shadow-[0_12px_24px_hsl(164_26%_16%/.07)]'}`}
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-colors ${selected ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'bg-[hsl(var(--muted))] text-[hsl(var(--primary))]'}`}><Icon size={23} strokeWidth={2.2} /></span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-base font-bold">{goal.label}{selected && <Check size={17} className="text-[hsl(var(--primary))]" />}</span>
                <span className="mt-1 block text-sm font-semibold text-[hsl(var(--accent))]">{goal.note}</span>
                <span className="mt-2 block max-w-lg text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{goal.detail}</span>
              </span>
            </button>
          );
        })}
      </div>
      {errors.goal && <p data-testid="error-goal" className="rounded-2xl bg-[hsl(var(--destructive)/.1)] px-4 py-3 text-sm font-semibold text-[hsl(var(--destructive))]">{errors.goal}</p>}
      <p className="rounded-2xl bg-[hsl(var(--secondary)/.45)] px-4 py-3 text-xs leading-relaxed text-[hsl(var(--foreground)/.7)]">No goal is permanent. Think of this as choosing today’s direction, not signing a contract with a calculator.</p>
    </div>
  );
}