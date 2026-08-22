import { Ruler, Scale, UserRound } from 'lucide-react';
import type { Inputs, Gender, HeightUnit, WeightUnit } from './types';

type Props = {
  inputs: Inputs;
  errors: Record<string, string>;
  update: (patch: Partial<Inputs>) => void;
};

function UnitToggle({ value, options, onChange, testId }: { value: string; options: string[]; onChange: (value: string) => void; testId: string }) {
  return (
    <div className="flex rounded-xl bg-[hsl(var(--muted))] p-1" role="group" aria-label="Unit selection">
          {options.map((option) => (
        <button
          key={option}
          type="button"
          data-testid={`${testId}-${option}`}
          onClick={() => onChange(option)}
          aria-pressed={value === option}
          className={`min-w-[56px] rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-[.14em] transition-all ${value === option ? 'bg-[hsl(var(--card))] text-[hsl(var(--primary))] shadow-sm' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'}`}
          >
          {option === 'imperial' ? 'ft / in' : option}
        </button>
      ))}
    </div>
  );
}

export function StepBasics({ inputs, errors, update }: Props) {
  return (
    <div className="space-y-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="age" className="flex items-center gap-2 text-sm font-bold text-[hsl(var(--foreground))]">
            <UserRound size={16} className="text-[hsl(var(--primary))]" /> Your age
          </label>
          <div className="relative">
            <input id="age" data-testid="input-age" inputMode="numeric" type="number" min="13" max="100" placeholder="e.g. 28" value={inputs.age} onChange={(event) => update({ age: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--card))] px-4 py-3.5 pr-14 text-base shadow-sm transition placeholder:text-[hsl(var(--muted-foreground))] focus:border-[hsl(var(--primary))]" />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">years</span>
          </div>
          {errors.age && <p data-testid="error-age" className="text-xs font-semibold text-[hsl(var(--destructive))]">{errors.age}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="gender" className="flex items-center gap-2 text-sm font-bold text-[hsl(var(--foreground))]">
            How do you identify?
          </label>
          <select id="gender" data-testid="select-gender" value={inputs.gender} onChange={(event) => update({ gender: event.target.value as Gender })} className="w-full appearance-none rounded-2xl border bg-[hsl(var(--card))] px-4 py-3.5 text-base shadow-sm focus:border-[hsl(var(--primary))]">
            <option value="" disabled>Select one</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p data-testid="error-gender" className="text-xs font-semibold text-[hsl(var(--destructive))]">{errors.gender}</p>}
        </div>
      </div>

      <div className="rounded-3xl border bg-[hsl(var(--card))] p-5 shadow-[0_14px_35px_hsl(164_26%_16%/.05)] sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold"><Ruler size={17} className="text-[hsl(var(--primary))]" /> Height</p>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Use whatever feels most natural.</p>
          </div>
          <UnitToggle value={inputs.heightUnit} options={['cm', 'imperial']} onChange={(value) => update({ heightUnit: value as HeightUnit })} testId="toggle-height" />
        </div>
        {inputs.heightUnit === 'cm' ? (
          <div className="relative">
            <input data-testid="input-height-cm" inputMode="decimal" type="number" min="100" max="240" placeholder="e.g. 172" value={inputs.heightCm} onChange={(event) => update({ heightCm: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--background))] px-4 py-3.5 pr-14 focus:border-[hsl(var(--primary))]" />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">cm</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <label className="relative">
              <span className="sr-only">Height feet</span>
              <input data-testid="input-height-feet" inputMode="numeric" type="number" min="3" max="8" placeholder="5" value={inputs.heightFeet} onChange={(event) => update({ heightFeet: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--background))] px-4 py-3.5 pr-10 focus:border-[hsl(var(--primary))]" />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">ft</span>
            </label>
            <label className="relative">
              <span className="sr-only">Height inches</span>
              <input data-testid="input-height-inches" inputMode="decimal" type="number" min="0" max="11" placeholder="8" value={inputs.heightInches} onChange={(event) => update({ heightInches: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--background))] px-4 py-3.5 pr-10 focus:border-[hsl(var(--primary))]" />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">in</span>
            </label>
          </div>
        )}
        {errors.height && <p data-testid="error-height" className="mt-2 text-xs font-semibold text-[hsl(var(--destructive))]">{errors.height}</p>}
      </div>

      <div className="rounded-3xl border bg-[hsl(var(--card))] p-5 shadow-[0_14px_35px_hsl(164_26%_16%/.05)] sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold"><Scale size={17} className="text-[hsl(var(--accent))]" /> Current weight</p>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">A useful starting point, not a judgement.</p>
          </div>
          <UnitToggle value={inputs.weightUnit} options={['kg', 'lb']} onChange={(value) => update({ weightUnit: value as WeightUnit })} testId="toggle-weight" />
        </div>
        <div className="relative">
          <input data-testid="input-weight" inputMode="decimal" type="number" min="35" max="500" placeholder={inputs.weightUnit === 'kg' ? 'e.g. 68' : 'e.g. 150'} value={inputs.weight} onChange={(event) => update({ weight: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--background))] px-4 py-3.5 pr-14 focus:border-[hsl(var(--primary))]" />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">{inputs.weightUnit}</span>
        </div>
        {errors.weight && <p data-testid="error-weight" className="mt-2 text-xs font-semibold text-[hsl(var(--destructive))]">{errors.weight}</p>}
      </div>
    </div>
  );
}