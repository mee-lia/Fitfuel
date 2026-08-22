import { Check, MapPin } from 'lucide-react';
import type { Inputs } from './types';
import { countries } from './data';

type Props = { inputs: Inputs; errors: Record<string, string>; update: (patch: Partial<Inputs>) => void };

export function StepLocation({ inputs, errors, update }: Props) {
  const country = countries.find((item) => item.name === inputs.country);
  const regions = country?.regions ?? [];
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))] sm:p-7">
        <MapPin size={23} className="mb-5" />
        <h3 className="font-serif text-2xl font-semibold">Make it feel like home.</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[hsl(var(--primary-foreground)/.78)]">We use your location to suggest familiar, easy-to-find meals. We do not save it or attach it to an account.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="country" className="text-sm font-bold">Country</label>
          <select id="country" data-testid="select-country" value={inputs.country} onChange={(event) => update({ country: event.target.value, region: '' })} className="w-full rounded-2xl border bg-[hsl(var(--card))] px-4 py-3.5 focus:border-[hsl(var(--primary))]">
            <option value="" disabled>Select country</option>
            {countries.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
          </select>
          {errors.country && <p data-testid="error-country" className="text-xs font-semibold text-[hsl(var(--destructive))]">{errors.country}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="region" className="text-sm font-bold">State or region</label>
          <select id="region" data-testid="select-region" disabled={!country} value={inputs.region} onChange={(event) => update({ region: event.target.value })} className="w-full rounded-2xl border bg-[hsl(var(--card))] px-4 py-3.5 disabled:cursor-not-allowed disabled:opacity-50 focus:border-[hsl(var(--primary))]">
            <option value="" disabled>{country ? 'Select state or region' : 'Choose a country first'}</option>
            {regions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          {errors.region && <p data-testid="error-region" className="text-xs font-semibold text-[hsl(var(--destructive))]">{errors.region}</p>}
        </div>
      </div>
      {country && inputs.region && (
        <div data-testid="location-confirmation" className="flex items-center gap-3 rounded-2xl border border-[hsl(var(--primary)/.3)] bg-[hsl(var(--primary)/.07)] px-4 py-3 text-sm font-semibold text-[hsl(var(--primary))]">
          <span className="grid size-7 place-items-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"><Check size={15} /></span>
          We’ll keep suggestions familiar to {inputs.region}, {inputs.country}.
        </div>
      )}
    </div>
  );
}