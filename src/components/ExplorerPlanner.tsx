import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, Compass, MapPin, Search,
  Sparkles, Users, WalletCards,
} from 'lucide-react';
import { featuredDestinations, travelInterests } from '../data/featuredDestinations';
import { generateExplorerItinerary } from '../services/explorerApi';
import {
  ExplorerDestination, ExplorerItineraryRequest, ExplorerItineraryResponse,
  ExplorerTripDraft, PlannerStep,
} from '../types/explorer';
import { BudgetLevel, Currency } from '../types/itinerary';
import { ExplorerResults } from './ExplorerResults';
import { TurnstileChallenge } from './TurnstileChallenge';

const stepOrder: PlannerStep[] = ['destination', 'dates', 'travellers', 'style', 'review'];
const visibleSteps: Array<{ id: PlannerStep; label: string }> = [
  { id: 'destination', label: 'Destination' },
  { id: 'dates', label: 'Dates' },
  { id: 'travellers', label: 'Travellers' },
  { id: 'style', label: 'Trip style' },
];

function toDateValue(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

function futureDate(days: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return toDateValue(date);
}

function tripLength(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return { nights: 0, days: 0 };
  const start = new Date(`${checkIn}T12:00:00`).getTime();
  const end = new Date(`${checkOut}T12:00:00`).getTime();
  const nights = Math.round((end - start) / 86_400_000);
  return nights > 0 ? { nights, days: nights + 1 } : { nights: 0, days: 0 };
}

function formatDate(value: string): string {
  if (!value) return 'Not selected';
  return new Intl.DateTimeFormat('en', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(`${value}T12:00:00`));
}

const initialDraft: ExplorerTripDraft = {
  destination: null,
  checkIn: futureDate(30),
  checkOut: futureDate(34),
  adults: 2,
  children: 0,
  rooms: 1,
  budget: 'mid-range',
  currency: 'MYR',
  interests: ['Local food', 'History & culture'],
};

export function ExplorerPlanner() {
  const [step, setStep] = useState<PlannerStep>('destination');
  const [draft, setDraft] = useState<ExplorerTripDraft>(initialDraft);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<ExplorerItineraryResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const length = useMemo(
    () => tripLength(draft.checkIn, draft.checkOut),
    [draft.checkIn, draft.checkOut],
  );
  const currentIndex = stepOrder.indexOf(step);
  const today = toDateValue(new Date());
  const dateError = draft.checkIn < today
    ? 'Check-in cannot be in the past.'
    : length.nights < 1
      ? 'Check-out must be after check-in.'
      : length.days > 30
        ? 'Explorer currently supports trips of up to 30 travel days.'
        : '';

  const matches = featuredDestinations.filter((destination) => {
    const value = query.trim().toLowerCase();
    if (!value) return true;
    return [
      destination.city, destination.province, destination.region,
      destination.tagline, ...destination.highlights,
    ].some((text) => text.toLowerCase().includes(value));
  });

  const canContinue =
    (step === 'destination' && Boolean(draft.destination))
    || (step === 'dates' && !dateError)
    || (step === 'travellers' && draft.adults > 0 && draft.rooms <= draft.adults)
    || (step === 'style' && draft.interests.length > 0);

  const goNext = () => {
    if (!canContinue) return;
    setStep(stepOrder[Math.min(currentIndex + 1, stepOrder.length - 1)]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setStep(stepOrder[Math.max(currentIndex - 1, 0)]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpTo = (target: PlannerStep) => {
    const targetIndex = stepOrder.indexOf(target);
    if (targetIndex <= currentIndex || step === 'review') {
      setStep(target);
    }
  };

  const toggleInterest = (interest: string) => {
    setDraft((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((value) => value !== interest)
        : [...current.interests, interest],
    }));
  };

  const createRequest = (): ExplorerItineraryRequest | null => {
    if (!draft.destination || dateError) return null;
    return {
      schemaVersion: '3.0',
      destination: {
        id: draft.destination.id,
        name: draft.destination.city,
        province: draft.destination.province,
        country: 'China',
      },
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      days: length.days,
      nights: length.nights,
      adults: draft.adults,
      children: draft.children,
      rooms: draft.rooms,
      budget: draft.budget,
      currency: draft.currency,
      interests: draft.interests,
    };
  };

  const generateTrip = async () => {
    const request = createRequest();
    if (!request || !turnstileToken || isGenerating) return;
    setGenerationError(null);
    setIsGenerating(true);
    try {
      const response = await generateExplorerItinerary(request, turnstileToken);
      setResult(response);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setGenerationError(
        error instanceof Error
          ? error.message
          : 'We could not create the itinerary. Please try again.',
      );
    } finally {
      setIsGenerating(false);
      setTurnstileToken(null);
      setTurnstileResetKey((current) => current + 1);
    }
  };

  if (result) {
    return (
      <ExplorerResults
        result={result}
        onEdit={() => {
          setResult(null);
          setStep('review');
        }}
        onStartOver={() => {
          setResult(null);
          setDraft(initialDraft);
          setQuery('');
          setStep('destination');
          setGenerationError(null);
        }}
      />
    );
  }

  return (
    <div className="explorer-page">
      <header className="explorer-header">
        <a href="#main-content" className="skip-link">Skip to planner</a>
        <div className="explorer-brand">
          <span className="explorer-mark" aria-hidden="true"><MapPin /></span>
          <span>ChinaEasy</span>
          <span className="explorer-badge">Explorer</span>
        </div>
        <nav className="explorer-nav" aria-label="Main navigation">
          <span>Discover</span>
          <span>Saved trips</span>
          <button type="button">Sign in</button>
        </nav>
      </header>

      <div className="explorer-layout">
        <aside className="journey-panel" aria-label="Trip planning progress">
          <div>
            <p className="journey-kicker">Your China journey</p>
            <h1>A trip shaped around you.</h1>
            <p className="journey-intro">
              Discover somewhere inspiring, then turn it into a practical plan in four
              simple steps.
            </p>
          </div>
          <ol className="journey-steps">
            {visibleSteps.map((item, index) => {
              const itemIndex = stepOrder.indexOf(item.id);
              const isCurrent = step === item.id;
              const isComplete = currentIndex > itemIndex;
              return (
                <li key={item.id} className={isCurrent ? 'current' : isComplete ? 'complete' : ''}>
                  <button type="button" onClick={() => jumpTo(item.id)}>
                    <span>{isComplete ? <Check /> : index + 1}</span>
                    <span>
                      <strong>{item.label}</strong>
                      <small>
                        {item.id === 'destination' && (draft.destination?.city || 'Choose a place')}
                        {item.id === 'dates' && (length.days ? `${length.days} days` : 'Choose dates')}
                        {item.id === 'travellers' && `${draft.adults + draft.children} travellers`}
                        {item.id === 'style' && `${draft.interests.length} interests`}
                      </small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="journey-scenery" aria-hidden="true"><span /><span /><span /></div>
        </aside>

        <main id="main-content" className="planner-main">
          {step === 'destination' && (
            <section aria-labelledby="destination-title">
              <StepHeading
                id="destination-title"
                eyebrow="Step 1 of 4 · Discover"
                title="Where would you like China to surprise you?"
                text="Choose a curated starting point or search by the kind of trip you want."
              />
              <label className="destination-search">
                <Search aria-hidden="true" />
                <span className="sr-only">Search destinations</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try a city, region, food, or scenery..."
                />
              </label>
              {matches.length ? (
                <div className="destination-cards">
                  {matches.map((destination) => (
                    <DestinationCard
                      key={destination.id}
                      destination={destination}
                      selected={draft.destination?.id === destination.id}
                      onSelect={() => {
                        setDraft((current) => ({ ...current, destination }));
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="planner-empty">
                  <Compass /><h2>No curated match yet</h2>
                  <p>Try searching for food, culture, scenery, or a featured city.</p>
                  <button type="button" onClick={() => setQuery('')}>Show featured places</button>
                </div>
              )}
            </section>
          )}

          {step === 'dates' && (
            <section aria-labelledby="dates-title">
              <StepHeading
                id="dates-title"
                eyebrow="Step 2 of 4 · Timing"
                title={`When will you explore ${draft.destination?.city}?`}
                text="Choose one date range. Your itinerary duration is calculated automatically."
              />
              <div className="form-card">
                <div className="date-grid">
                  <Field label="Check-in" icon={<CalendarDays />}>
                    <input
                      type="date"
                      value={draft.checkIn}
                      min={today}
                      onChange={(event) => {
                        const checkIn = event.target.value;
                        let checkOut = draft.checkOut;
                        if (!checkOut || checkOut <= checkIn) {
                          const next = new Date(`${checkIn}T12:00:00`);
                          next.setDate(next.getDate() + 1);
                          checkOut = toDateValue(next);
                        }
                        setDraft((current) => ({ ...current, checkIn, checkOut }));
                      }}
                    />
                  </Field>
                  <Field label="Check-out" icon={<CalendarDays />}>
                    <input
                      type="date"
                      value={draft.checkOut}
                      min={draft.checkIn || today}
                      onChange={(event) => setDraft((current) => ({
                        ...current, checkOut: event.target.value,
                      }))}
                    />
                  </Field>
                </div>
                <div className="duration-card" aria-live="polite">
                  <span><CalendarDays /></span>
                  <div>
                    <small>Your trip length</small>
                    <strong>
                      {length.days
                        ? `${length.days} travel days · ${length.nights} nights`
                        : 'Choose a valid date range'}
                    </strong>
                  </div>
                </div>
                {dateError && <p className="field-error" role="alert">{dateError}</p>}
              </div>
            </section>
          )}

          {step === 'travellers' && (
            <section aria-labelledby="travellers-title">
              <StepHeading
                id="travellers-title"
                eyebrow="Step 3 of 4 · Your group"
                title="Who is travelling?"
                text="These details help shape pacing and accommodation suggestions."
              />
              <div className="form-card traveller-form">
                <Counter label="Adults" detail="Age 18 and above" value={draft.adults} min={1} max={10}
                  onChange={(adults) => setDraft((current) => ({
                    ...current, adults, rooms: Math.min(current.rooms, adults),
                  }))}
                />
                <Counter label="Children" detail="Age 17 and below" value={draft.children} min={0} max={6}
                  onChange={(children) => setDraft((current) => ({ ...current, children }))}
                />
                <Counter label="Rooms" detail="One room per adult maximum" value={draft.rooms}
                  min={1} max={Math.min(5, draft.adults)}
                  onChange={(rooms) => setDraft((current) => ({ ...current, rooms }))}
                />
              </div>
            </section>
          )}

          {step === 'style' && (
            <section aria-labelledby="style-title">
              <StepHeading
                id="style-title"
                eyebrow="Step 4 of 4 · Make it yours"
                title="What should your trip feel like?"
                text="Choose one or more interests, then set the spending style."
              />
              <div className="interest-grid">
                {travelInterests.map((interest) => {
                  const selected = draft.interests.includes(interest);
                  return (
                    <button type="button" key={interest}
                      className={selected ? 'interest selected' : 'interest'}
                      onClick={() => toggleInterest(interest)} aria-pressed={selected}
                    >
                      <span>{selected && <Check />}</span>{interest}
                    </button>
                  );
                })}
              </div>
              <div className="form-card preference-row">
                <Field label="Budget style" icon={<WalletCards />}>
                  <select value={draft.budget} onChange={(event) => setDraft((current) => ({
                    ...current, budget: event.target.value as BudgetLevel,
                  }))}>
                    <option value="economy">Economy</option>
                    <option value="mid-range">Mid-range</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </Field>
                <Field label="Display currency" icon={<span className="field-icon-text">FX</span>}>
                  <select value={draft.currency} onChange={(event) => setDraft((current) => ({
                    ...current, currency: event.target.value as Currency,
                  }))}>
                    {(['MYR', 'CNY', 'USD', 'SGD'] as Currency[]).map((currency) => (
                      <option key={currency}>{currency}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </section>
          )}

          {step === 'review' && draft.destination && (
            <section aria-labelledby="review-title">
              <StepHeading
                id="review-title"
                eyebrow="Ready to plan"
                title={`${draft.destination.city} is waiting.`}
                text="Review the trip details first. Accommodation will appear after the dated itinerary."
              />
              <div className="review-hero">
                <Scenery destination={draft.destination} className="review-art" />
                <div>
                  <span>{draft.destination.province}, China</span>
                  <h2>{draft.destination.city}</h2>
                  <p>{draft.destination.tagline}</p>
                </div>
              </div>
              <div className="review-grid">
                <ReviewItem icon={<CalendarDays />} label="Travel dates"
                  primary={`${formatDate(draft.checkIn)} – ${formatDate(draft.checkOut)}`}
                  detail={`${length.days} days · ${length.nights} nights`}
                />
                <ReviewItem icon={<Users />} label="Travellers"
                  primary={`${draft.adults} adults${draft.children ? ` · ${draft.children} children` : ''}`}
                  detail={`${draft.rooms} ${draft.rooms === 1 ? 'room' : 'rooms'}`}
                />
                <ReviewItem icon={<WalletCards />} label="Budget"
                  primary={draft.budget.replace('-', ' ')}
                  detail={`Prices displayed in ${draft.currency}`}
                />
                <ReviewItem icon={<Sparkles />} label="Interests"
                  primary={draft.interests.join(', ')}
                />
              </div>
              <div className="result-order">
                <h2>Your result will be organised like this</h2>
                <ol>
                  <li><span>1</span><div><strong>Trip overview</strong><small>Dates, travellers, pace, and practical notes</small></div></li>
                  <li><span>2</span><div><strong>Dated daily itinerary</strong><small>A realistic plan for every travel day</small></div></li>
                  <li><span>3</span><div><strong>Accommodation</strong><small>Five suggestions, clearly marked if unverified</small></div></li>
                </ol>
              </div>
              <TurnstileChallenge
                onTokenChange={setTurnstileToken}
                resetKey={turnstileResetKey}
              />
              {generationError && (
                <div className="generation-error" role="alert">
                  <strong>We couldn’t generate this trip.</strong>
                  <span>{generationError}</span>
                  <span>Complete the security check again, then retry.</span>
                </div>
              )}
            </section>
          )}

          <footer className="planner-actions">
            {currentIndex > 0 && (
              <button type="button" className="secondary-action" onClick={goBack}>
                <ArrowLeft /> Back
              </button>
            )}
            <span className="action-spacer" />
            {step !== 'review' ? (
              <button type="button" className="primary-action" onClick={goNext} disabled={!canContinue}>
                Continue <ArrowRight />
              </button>
            ) : (
              <button
                type="button"
                className="primary-action"
                onClick={generateTrip}
                disabled={isGenerating || !turnstileToken}
              >
                {isGenerating ? 'Building your trip…' : 'Build my trip'}
                <Sparkles />
              </button>
            )}
          </footer>
        </main>
      </div>
    </div>
  );
}

function StepHeading({ id, eyebrow, title, text }: {
  id: string; eyebrow: string; title: string; text: string;
}) {
  return (
    <div className="step-heading">
      <p>{eyebrow}</p><h2 id={id}>{title}</h2><span>{text}</span>
    </div>
  );
}

function Scenery({ destination, className = '' }: {
  destination: ExplorerDestination; className?: string;
}) {
  return (
    <span className={`${className} destination-art bg-gradient-to-br ${destination.palette}`} aria-hidden="true">
      <span className="art-sun" /><span className="art-mountain one" /><span className="art-mountain two" />
    </span>
  );
}

function DestinationCard({ destination, selected, onSelect }: {
  destination: ExplorerDestination; selected: boolean; onSelect: () => void;
}) {
  return (
    <button type="button" className={`destination-card ${selected ? 'selected' : ''}`}
      onClick={onSelect} aria-pressed={selected}
    >
      <Scenery destination={destination} />
      {selected && <span className="selected-check"><Check /></span>}
      <span className="destination-content">
        <span className="destination-region">{destination.region}</span>
        <strong>{destination.city}</strong>
        <span>{destination.tagline}</span>
        <span className="destination-tags">
          {destination.highlights.map((highlight) => <small key={highlight}>{highlight}</small>)}
        </span>
      </span>
    </button>
  );
}

function Field({ label, icon, children }: {
  label: string; icon: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <label className="explorer-field">
      <span>{icon}{label}</span>{children}
    </label>
  );
}

function Counter({ label, detail, value, min, max, onChange }: {
  label: string; detail: string; value: number; min: number; max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="counter">
      <div><strong>{label}</strong><span>{detail}</span></div>
      <div className="counter-controls">
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min}
          aria-label={`Remove one ${label.toLowerCase()}`}>−</button>
        <strong aria-live="polite">{value}</strong>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max}
          aria-label={`Add one ${label.toLowerCase()}`}>+</button>
      </div>
    </div>
  );
}

function ReviewItem({ icon, label, primary, detail }: {
  icon: React.ReactNode; label: string; primary: string; detail?: string;
}) {
  return (
    <div className="review-item">
      <span>{icon}</span>
      <div><small>{label}</small><strong>{primary}</strong>{detail && <em>{detail}</em>}</div>
    </div>
  );
}
