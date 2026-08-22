import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleHelp, LoaderCircle, RotateCcw, Sparkles, Sprout } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { StepBasics } from '@/components/fitfuel/StepBasics';
import { StepGoal } from '@/components/fitfuel/StepGoal';
import { StepLocation } from '@/components/fitfuel/StepLocation';
import { StepMeals } from '@/components/fitfuel/StepMeals';
import { StepResults } from '@/components/fitfuel/StepResults';
import { calculateNutrition } from '@/components/fitfuel/calculations';
import type { Inputs } from '@/components/fitfuel/types';

const queryClient = new QueryClient();
const initialInputs: Inputs = {
  age: '',
  gender: '',
  heightUnit: 'cm',
  heightCm: '',
  heightFeet: '',
  heightInches: '',
  weightUnit: 'kg',
  weight: '',
  goal: '',
  country: '',
  region: '',
};

const encouragements = [
  'No perfect inputs required. Just a useful starting point.',
  'A good plan should leave room for actual life.',
  'You bring the context. We’ll bring the calculator.',
  'Progress likes a plan that is easy to repeat.',
  'Good food, sensible numbers, zero guilt trip.',
];

function Home() {
  const [inputs, setInputs] = useState<Inputs>(initialInputs);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [encouragementIndex, setEncouragementIndex] = useState(0);
  const calculations = useMemo(() => {
    if (!inputs.age || !inputs.weight || !inputs.goal) return null;
    return calculateNutrition(inputs);
  }, [inputs]);

  useEffect(() => {
    if (!loading) return undefined;
    const timeout = window.setTimeout(() => {
      setLoading(false);
      setStep(4);
      setEncouragementIndex((index) => index + 1);
    }, 1550);
    return () => window.clearTimeout(timeout);
  }, [loading]);

  const update = (patch: Partial<Inputs>) => {
    setInputs((current) => ({ ...current, ...patch }));
    setErrors({});
  };

  const validate = (currentStep: number) => {
    const nextErrors: Record<string, string> = {};
    if (currentStep === 1) {
      const age = Number(inputs.age);
      const height = inputs.heightUnit === 'cm'
        ? Number(inputs.heightCm)
        : (Number(inputs.heightFeet) * 30.48) + (Number(inputs.heightInches || 0) * 2.54);
      const weight = inputs.weightUnit === 'kg' ? Number(inputs.weight) : Number(inputs.weight) * 0.453592;
      if (!inputs.age || !Number.isFinite(age) || age < 13 || age > 100) nextErrors.age = 'Enter an age between 13 and 100.';
      if (!inputs.gender) nextErrors.gender = 'Choose an option so we can make the estimate more useful.';
      if (!height || height < 100 || height > 240 || (inputs.heightUnit === 'imperial' && (Number(inputs.heightInches || 0) > 11 || Number(inputs.heightFeet) < 3))) nextErrors.height = 'Add a height between 100 and 240 cm.';
      if (!inputs.weight || !Number.isFinite(weight) || weight < 35 || weight > 500) nextErrors.weight = 'Enter a weight between 35 and 500 kg equivalent.';
    }
    if (currentStep === 2 && !inputs.goal) nextErrors.goal = 'Pick the direction that feels most like you right now.';
    if (currentStep === 3) {
      if (!inputs.country) nextErrors.country = 'Choose a country first.';
      if (!inputs.region) nextErrors.region = 'Choose a state or region for more familiar ideas.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validate(step)) return;
    setEncouragementIndex((index) => index + 1);
    if (step === 3) {
      setLoading(true);
      return;
    }
    setStep((current) => Math.min(5, current + 1));
  };

  const goBack = () => {
    if (step > 1 && !loading) {
      setErrors({});
      setStep((current) => current - 1);
    }
  };

  const reset = () => {
    setInputs(initialInputs);
    setErrors({});
    setLoading(false);
    setStep(1);
    setEncouragementIndex(0);
  };

  const adjust = () => {
    setErrors({});
    setStep(1);
  };

  if (loading) {
    return <LoadingMoment encouragement={encouragements[(encouragementIndex + 1) % encouragements.length]} />;
  }

  return (
    <main className="grain screen-wash min-h-[100dvh] overflow-hidden">
      <header className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-5 sm:px-8 sm:py-7">
        <button type="button" data-testid="button-start-over-top" onClick={reset} className="group flex items-center gap-2.5 text-left">
          <span className="grid size-9 place-items-center rounded-xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-[0_6px_14px_hsl(163_48%_36%/.18)] transition-transform group-hover:rotate-[-8deg]"><Sprout size={19} /></span>
          <span><span className="block font-serif text-xl font-bold leading-none">FitFuel</span><span className="mt-1 block text-[10px] font-bold uppercase tracking-[.18em] text-[hsl(var(--muted-foreground))]">Eat well. Move forward.</span></span>
        </button>
        <div className="hidden items-center gap-2 text-xs font-semibold text-[hsl(var(--muted-foreground))] sm:flex"><CircleHelp size={15} /> A private, one-minute check-in</div>
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pb-12 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 lg:pb-20">
        <aside className="relative hidden pt-14 lg:block">
          <div className="animate-enter-up">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-[hsl(var(--primary))]">Your everyday nutrition co-pilot</p>
            <h1 className="max-w-md font-serif text-[clamp(3.5rem,5vw,5.25rem)] leading-[.94] tracking-[-.045em]">Make food<br /><em className="font-serif text-[hsl(var(--accent))]">work for you.</em></h1>
            <p className="mt-7 max-w-sm text-base leading-7 text-[hsl(var(--muted-foreground))]">Tell us a few things. Get a realistic day of food, numbers you can use, and none of the side-eye.</p>
          </div>
          <div className="relative mt-20 h-44 w-full max-w-sm animate-enter-up delay-2">
            <div className="absolute left-10 top-8 size-32 rounded-[38%_62%_65%_35%] bg-[hsl(var(--secondary))] rotate-[-17deg]" />
            <div className="absolute left-28 top-0 size-28 rounded-[65%_35%_40%_60%] border-[13px] border-[hsl(var(--accent)/.5)] rotate-[25deg] animate-bob" />
            <div className="absolute left-0 top-24 h-2 w-48 rounded-full bg-[hsl(var(--primary)/.18)]" />
            <div className="absolute left-16 top-16 size-16 rounded-full border-[7px] border-[hsl(var(--primary))] bg-[hsl(var(--background))]" />
            <div className="absolute left-[82px] top-[81px] size-2.5 rounded-full bg-[hsl(var(--primary))]" />
            <div className="absolute left-[98px] top-[81px] size-2.5 rounded-full bg-[hsl(var(--primary))]" />
            <div className="absolute left-[87px] top-[92px] h-2 w-5 rounded-b-full border-b-2 border-[hsl(var(--accent))]" />
          </div>
          <div className="mt-10 flex max-w-sm items-start gap-3 border-t pt-5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
            <Check size={16} className="mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
            <span>Nothing leaves this page. Your answers stay anonymous in this little browser tab.</span>
          </div>
        </aside>

        <section className="min-w-0 pt-2 sm:pt-6 lg:pt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div className="flex items-center gap-2" aria-label={`Step ${step} of 5`}>
              {Array.from({ length: 5 }, (_, index) => {
                const stepNumber = index + 1;
                return <span key={stepNumber} data-testid={`progress-step-${stepNumber}`} className={`h-2 rounded-full transition-all duration-500 ${stepNumber <= step ? 'w-10 bg-[hsl(var(--primary))]' : 'w-5 bg-[hsl(var(--muted))]'}`} />;
              })}
            </div>
            <span data-testid="text-step-count" className="font-mono text-xs font-bold text-[hsl(var(--muted-foreground))]">0{step} <span className="font-sans font-normal">/ 05</span></span>
          </div>
          <div className="rounded-[2rem] border bg-[hsl(var(--card)/.9)] p-5 shadow-[0_20px_65px_hsl(164_26%_16%/.08)] backdrop-blur-sm sm:p-8 md:p-10">
            <div key={step} className="animate-enter-up">
              <StepHeading step={step} encouragement={encouragements[encouragementIndex % encouragements.length]} />
              {step === 1 && <StepBasics inputs={inputs} errors={errors} update={update} />}
              {step === 2 && <StepGoal inputs={inputs} errors={errors} update={update} />}
              {step === 3 && <StepLocation inputs={inputs} errors={errors} update={update} />}
              {step === 4 && calculations && <StepResults inputs={inputs} calculations={calculations} />}
              {step === 5 && calculations && <StepMeals inputs={inputs} calculations={calculations} />}
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" data-testid="button-back" onClick={goBack} disabled={step === 1} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] disabled:pointer-events-none disabled:opacity-0"><ArrowLeft size={16} /> Back</button>
              {step < 5 ? (
                <button type="button" data-testid={`button-continue-step-${step}`} onClick={goNext} className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-[hsl(var(--primary))] px-5 py-3.5 text-sm font-bold text-[hsl(var(--primary-foreground))] shadow-[0_9px_20px_hsl(163_48%_36%/.2)] transition hover:-translate-y-0.5 hover:shadow-[0_13px_25px_hsl(163_48%_36%/.25)] active:translate-y-0">{step === 3 ? 'Build my plan' : step === 4 ? 'See my sample day' : 'Keep going'}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></button>
              ) : (
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                  <button type="button" data-testid="button-adjust-inputs" onClick={adjust} className="inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-bold text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--muted))]"><RotateCcw size={16} /> Adjust inputs</button>
                  <button type="button" data-testid="button-start-over" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[hsl(var(--accent))] px-5 py-3.5 text-sm font-bold text-[hsl(var(--accent-foreground))] shadow-[0_9px_20px_hsl(11_78%_63%/.2)] transition hover:-translate-y-0.5"><Sparkles size={16} /> Start a fresh plan</button>
                </div>
              )}
            </div>
          </div>
          <p data-testid="text-encouragement" className="mt-5 text-center text-sm font-semibold text-[hsl(var(--muted-foreground))]">“{encouragements[encouragementIndex % encouragements.length]}”</p>
        </section>
      </div>
    </main>
  );
}

function StepHeading({ step, encouragement }: { step: number; encouragement: string }) {
  const copy = {
    1: { eyebrow: 'First, the basics', title: 'Let’s meet you where you are.', detail: 'A few numbers help us make this feel personal — and kind.' },
    2: { eyebrow: 'Choose your direction', title: 'What would feel like a win?', detail: 'There is no “best” goal. Pick what matters in this season.' },
    3: { eyebrow: 'Make it familiar', title: 'Where do you eat?', detail: 'Your region helps us turn nutrition math into food you might actually look forward to.' },
    4: { eyebrow: 'Your numbers, decoded', title: 'Here’s your starting line.', detail: 'Useful guardrails for a normal day — not a grade you can fail.' },
    5: { eyebrow: 'The delicious part', title: 'A sample day with momentum.', detail: 'Use this as a sketch, not a script. Trade, remix, repeat.' },
  }[step as 1 | 2 | 3 | 4 | 5];
  return (
    <header className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[.19em] text-[hsl(var(--primary))]">{copy.eyebrow}</p>
      <h2 data-testid="text-step-title" className="mt-3 max-w-2xl font-serif text-[clamp(2.2rem,5vw,3.4rem)] leading-[.98] tracking-[-.035em]">{copy.title}</h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{copy.detail}</p>
      {step > 1 && step < 4 && <p className="mt-3 text-xs font-semibold text-[hsl(var(--accent))]">{encouragement}</p>}
    </header>
  );
}

function LoadingMoment({ encouragement }: { encouragement: string }) {
  return (
    <main data-testid="loading-moment" className="grain screen-wash grid min-h-[100dvh] place-items-center px-6">
      <section className="animate-enter-up w-full max-w-md text-center">
        <div className="relative mx-auto mb-9 grid size-28 place-items-center">
          <div className="absolute inset-0 rounded-[38%_62%_55%_45%] border-2 border-[hsl(var(--primary)/.25)] animate-pulse-ring" />
          <div className="absolute inset-3 rounded-[55%_45%_42%_58%] bg-[hsl(var(--secondary))] rotate-12" />
          <LoaderCircle size={31} className="relative animate-spin text-[hsl(var(--primary))]" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[hsl(var(--primary))]">A tiny bit of kitchen magic</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight">Crunching the useful bits.</h1>
        <p data-testid="text-loading-message" className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{encouragement}</p>
        <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-2 text-xs font-semibold text-[hsl(var(--muted-foreground))]"><span className="size-2 rounded-full bg-[hsl(var(--accent))]" /><span>Keeping it realistic</span><span className="size-2 rounded-full bg-[hsl(var(--primary))]" /></div>
      </section>
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;