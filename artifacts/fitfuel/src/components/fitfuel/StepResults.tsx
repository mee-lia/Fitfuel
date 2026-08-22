import { useState, type ReactNode } from 'react';
import { ChevronDown, CircleHelp, Droplets, HeartPulse, ShieldCheck, Wheat } from 'lucide-react';
import type { Calculations, Inputs } from './types';
import { activityNote, getPriorities } from './data';

type Props = { inputs: Inputs; calculations: Calculations };

export function StepResults({ inputs, calculations }: Props) {
  const [showExplainer, setShowExplainer] = useState(false);
  const agePriority = getPriorities(calculations.ageBand, inputs.gender);
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[2rem] bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))] sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-16 size-52 rounded-full border-[24px] border-[hsl(var(--primary-foreground)/.1)]" />
        <div className="relative">
          <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[hsl(var(--primary-foreground)/.7)]"><HeartPulse size={15} /> Your daily starting point</div>
          <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
            <strong data-testid="text-daily-calories" className="font-serif text-6xl leading-none tracking-tight">{calculations.calories.toLocaleString()}</strong>
            <span className="mb-1 text-sm font-bold uppercase tracking-widest text-[hsl(var(--primary-foreground)/.72)]">kcal / day</span>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[hsl(var(--primary-foreground)/.8)]">{activityNote}</p>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <MacroCard label="Protein" value={calculations.protein} unit="g" caption="repair & strength" icon={<ShieldCheck size={18} />} color="primary" testId="protein" />
        <MacroCard label="Carbs" value={calculations.carbs} unit="g" caption="energy to spend" icon={<Wheat size={18} />} color="accent" testId="carbs" />
        <MacroCard label="Fat" value={calculations.fat} unit="g" caption="steady fuel" icon={<Droplets size={18} />} color="orange" testId="fat" />
      </section>

      <section className="rounded-3xl border bg-[hsl(var(--card))] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Worth a little extra attention</p>
            <h3 data-testid="text-age-priority" className="mt-2 font-serif text-2xl">{agePriority.label}</h3>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[hsl(var(--secondary)/.6)] text-[hsl(var(--foreground))]"><CircleHelp size={18} /></span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {agePriority.items.map((item) => <span key={item.label} data-testid={`badge-priority-${item.label.toLowerCase().replaceAll(' ', '-')}`} className="rounded-full bg-[hsl(var(--muted))] px-3 py-1.5 text-xs font-bold text-[hsl(var(--foreground)/.8)]">{item.label}</span>)}
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {agePriority.items.map((item) => (
            <div key={`${item.label}-reason`} data-testid={`text-priority-reason-${item.label.toLowerCase().replaceAll(' ', '-')}`} className="rounded-2xl bg-[hsl(var(--muted)/.45)] px-3 py-2.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              <strong className="text-[hsl(var(--foreground))]">{item.label}:</strong> {item.reason}
            </div>
          ))}
        </div>
        <button type="button" data-testid="button-age-explainer" onClick={() => setShowExplainer(!showExplainer)} aria-expanded={showExplainer} className="mt-5 flex w-full items-center justify-between border-t pt-4 text-left text-sm font-bold text-[hsl(var(--primary))]">
          Why does age change the plan?
          <ChevronDown size={18} className={`transition-transform ${showExplainer ? 'rotate-180' : ''}`} />
        </button>
        {showExplainer && <p data-testid="text-age-explainer" className="mt-3 max-w-2xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{agePriority.explanation} These are practical priorities, not a diagnosis — variety still does most of the heavy lifting.</p>}
      </section>

      <p data-testid="text-age-adjustment" className="rounded-2xl border border-[hsl(var(--accent)/.28)] bg-[hsl(var(--accent)/.08)] px-4 py-3 text-sm leading-relaxed text-[hsl(var(--foreground)/.8)]">
        Recommendations adjusted for your age group because nutrient needs genuinely change as we get older — this isn’t a one-size-fits-all plan. <strong className="text-[hsl(var(--foreground))]">{calculations.ageAdjustment}</strong>
      </p>

      <section className="grid gap-3 border-t pt-5 text-sm sm:grid-cols-2">
        <div className="rounded-2xl bg-[hsl(var(--muted)/.55)] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Your estimate starts with</p>
          <p data-testid="text-bmr" className="mt-2 font-mono text-xl font-bold">{calculations.bmr.toLocaleString()} <span className="font-sans text-xs font-semibold text-[hsl(var(--muted-foreground))]">BMR kcal</span></p>
          <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">Mifflin–St Jeor, a well-studied resting-energy estimate.</p>
        </div>
        <div className="rounded-2xl bg-[hsl(var(--secondary)/.35)] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">The real-life adjustment</p>
          <p data-testid="text-maintenance" className="mt-2 font-mono text-xl font-bold">{calculations.maintenance.toLocaleString()} <span className="font-sans text-xs font-semibold text-[hsl(var(--muted-foreground))]">maintenance kcal</span></p>
          <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">Then your {inputs.goal === 'loss' ? 'gentle deficit' : inputs.goal === 'gain' ? 'small surplus' : 'training buffer'} is added.</p>
        </div>
      </section>
      <p className="text-center text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">Estimates are a starting point, not a rulebook. Your energy, performance, and hunger are useful feedback too.</p>
    </div>
  );
}

function MacroCard({ label, value, unit, caption, icon, color, testId }: { label: string; value: number; unit: string; caption: string; icon: ReactNode; color: 'primary' | 'accent' | 'orange'; testId: string }) {
  const colorClass = color === 'primary' ? 'text-[hsl(var(--primary))] bg-[hsl(var(--primary)/.1)]' : color === 'accent' ? 'text-[hsl(var(--accent))] bg-[hsl(var(--accent)/.1)]' : 'text-[#c88336] bg-[#c88336]/10';
  return (
    <div className="rounded-3xl border bg-[hsl(var(--card))] p-4 sm:p-5">
      <div className={`mb-5 grid size-9 place-items-center rounded-xl ${colorClass}`}>{icon}</div>
      <p className="text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">{label}</p>
      <p data-testid={`text-${testId}`} className="mt-1 font-mono text-2xl font-bold">{value}<span className="ml-1 text-sm font-normal text-[hsl(var(--muted-foreground))]">{unit}</span></p>
      <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{caption}</p>
    </div>
  );
}