import {
  AlertTriangle, ArrowLeft, CalendarDays, Clock, Hotel,
  MapPin, RefreshCw, Sparkles, Users, WalletCards,
} from 'lucide-react';
import { ExplorerItineraryResponse } from '../types/explorer';

interface ExplorerResultsProps {
  result: ExplorerItineraryResponse;
  onEdit: () => void;
  onStartOver: () => void;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`));
}

export function ExplorerResults({
  result,
  onEdit,
  onStartOver,
}: ExplorerResultsProps) {
  const { destination, tripDetails } = result;

  return (
    <div className="results-page">
      <header className="results-header">
        <div className="explorer-brand">
          <span className="explorer-mark" aria-hidden="true"><MapPin /></span>
          <span>ChinaEasy</span>
          <span className="explorer-badge">Explorer</span>
        </div>
        <div className="results-header-actions">
          <button type="button" onClick={onEdit}><ArrowLeft /> Edit trip</button>
          <button type="button" onClick={onStartOver}><RefreshCw /> New trip</button>
        </div>
      </header>

      <main className="results-main">
        <section className="result-intro" aria-labelledby="result-title">
          <p>Your China journey</p>
          <h1 id="result-title">{tripDetails.days} days in {destination.name}</h1>
          <span>{tripDetails.summary}</span>
          <div className="result-facts">
            <span><CalendarDays />{formatDate(tripDetails.checkIn)} – {formatDate(tripDetails.checkOut)}</span>
            <span><Users />{tripDetails.adults + tripDetails.children} travellers · {tripDetails.rooms} {tripDetails.rooms === 1 ? 'room' : 'rooms'}</span>
            <span><WalletCards />{tripDetails.budget.replace('-', ' ')} · {tripDetails.currency}</span>
          </div>
        </section>

        <nav className="result-jump-nav" aria-label="Trip result sections">
          <a href="#overview">Trip overview</a>
          <a href="#itinerary">Daily itinerary</a>
          <a href="#accommodation">Accommodation</a>
        </nav>

        <section id="overview" className="result-section">
          <SectionHeading
            number="01"
            eyebrow="Start here"
            title="Trip overview"
            text="The essentials to understand before looking at individual days or hotels."
          />
          <div className="overview-grid">
            <article className="overview-card">
              <span><Sparkles /></span>
              <div><small>Recommended pace</small><strong>{tripDetails.pace}</strong></div>
            </article>
            <article className="overview-card wide">
              <h3>Practical notes</h3>
              <ul>
                {tripDetails.practicalNotes.map((note) => <li key={note}>{note}</li>)}
              </ul>
            </article>
          </div>
        </section>

        <section id="itinerary" className="result-section">
          <SectionHeading
            number="02"
            eyebrow="Day by day"
            title="Dated daily itinerary"
            text="A practical sequence that keeps nearby activities together."
          />
          <div className="day-list">
            {result.dailyPlan.map((day) => (
              <article key={`${day.day}-${day.date}`} className="day-card">
                <header>
                  <span>Day {day.day}</span>
                  <div>
                    <h3>{day.summary}</h3>
                    <p>{formatDate(day.date)}</p>
                  </div>
                </header>
                <ol>
                  {day.activities.map((activity) => (
                    <li key={`${activity.time}-${activity.place}`}>
                      <span><Clock />{activity.time}</span>
                      <div><strong>{activity.place}</strong><p>{activity.description}</p></div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section id="accommodation" className="result-section">
          <SectionHeading
            number="03"
            eyebrow="After the itinerary"
            title="Accommodation ideas"
            text="Five areas and properties to investigate after you understand the trip geography."
          />
          <div className="hotel-warning">
            <AlertTriangle />
            <div>
              <strong>Suggestions are currently unverified</strong>
              <p>Prices, ratings, room availability, and booking links are intentionally omitted until a live hotel provider is connected.</p>
            </div>
          </div>
          <div className="result-hotels">
            {result.accommodation.map((hotel, index) => (
              <article key={`${hotel.name}-${index}`} className="result-hotel">
                <span className="hotel-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="hotel-icon"><Hotel /></div>
                <div>
                  <small>{hotel.area} · {hotel.category.replace('-', ' ')}</small>
                  <h3>{hotel.name}</h3>
                  <p>{hotel.description}</p>
                  <span>AI suggestion · Availability not verified</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {result.warnings.length > 0 && (
          <aside className="result-warnings">
            <h2>Important information</h2>
            <ul>{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
            <small>Request reference: {result.requestId}</small>
          </aside>
        )}
      </main>
    </div>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  text,
}: {
  number: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="result-section-heading">
      <span>{number}</span>
      <div><p>{eyebrow}</p><h2>{title}</h2><small>{text}</small></div>
    </div>
  );
}
