import { useState } from 'react';
import { initialFacilities } from './data/facilities';

type Section = 'Overview' | 'Facilities' | 'Bookings' | 'Schedule' | 'Notifications' | 'Watchlist' | 'Lost & Found' | 'Overseer management' | 'Maintenance';

const navGroups: { label: string; items: Section[] }[] = [
  { label: 'WORKSPACE', items: ['Overview', 'Facilities'] },
  { label: 'PLANNING', items: ['Bookings', 'Schedule', 'Watchlist'] },
  { label: 'OPERATIONS', items: ['Notifications', 'Lost & Found', 'Maintenance'] },
  { label: 'ADMINISTRATION', items: ['Overseer management'] },
];

const descriptions: Record<Section, string> = {
  Overview: 'A starting workspace for the college’s facilities and event operations.',
  Facilities: 'The four facilities agreed for the first release. Their actual capacities and equipment still need to be entered.',
  Bookings: 'Booking requests, approvals and reservation rules will be developed in a later module.',
  Schedule: 'The shared weekly timetable will show confirmed bookings and clearly labelled tentative events.',
  Notifications: 'In-app and external notifications will be connected after the booking and user modules are defined.',
  Watchlist: 'Users will be able to watch a facility and time slot and receive an alert when it becomes available.',
  'Lost & Found': 'Found-item catalogues will be organized by facility, with claim and return tracking.',
  'Overseer management': 'Individual overseer accounts, approval history and audit records will be managed here.',
  Maintenance: 'Overseers will be able to close a facility for cleaning or maintenance and review affected bookings.',
};

function Icon({ children }: { children: string }) {
  return <span className="nav-icon" aria-hidden="true">{children}</span>;
}

export default function App() {
  const [active, setActive] = useState<Section>('Overview');
  const isOverview = active === 'Overview';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark">CF</div>
          <div>
            <div className="brand-name">Campus Facilities</div>
            <div className="brand-subtitle">COLLEGE MANAGEMENT</div>
          </div>
        </div>

        <div className="workspace-switcher">
          <span className="workspace-dot" />
          <span>College workspace</span>
          <span className="chevron">⌄</span>
        </div>

        {navGroups.map((group) => (
          <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => {
              const planned = !['Overview', 'Facilities'].includes(item);
              return (
                <button
                  className={`nav-item ${active === item ? 'active' : ''}`}
                  key={item}
                  onClick={() => setActive(item)}
                  type="button"
                >
                  <Icon>{({
                    Overview: '▦', Facilities: '▤', Bookings: '▣', Schedule: '▦',
                    Notifications: '◉', Watchlist: '☆', 'Lost & Found': '⌕',
                    'Overseer management': '♙', Maintenance: '⚙',
                  } as Record<Section, string>)[item]}</Icon>
                  <span>{item}</span>
                  {planned && <span className="planned-dot" title="Planned module">·</span>}
                </button>
              );
            })}
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="env-pill"><span className="status-dot" /> FOUNDATION BUILD</div>
          <div className="profile-row">
            <div className="avatar">AD</div>
            <div>
              <div className="profile-name">Administrator</div>
              <div className="profile-role">Account setup pending</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-separator">/</span><strong>{active}</strong></div>
          <div className="topbar-right">
            <span className="read-only-label"><span className="status-dot" /> INITIAL FOUNDATION</span>
            <button className="topbar-button" type="button" onClick={() => setActive('Facilities')}>View facilities <span>↗</span></button>
          </div>
        </header>

        <div className="page-wrap">
          <section className="page-heading">
            <div>
              <div className="eyebrow">COLLEGE FACILITY MANAGEMENT</div>
              <h1>{isOverview ? 'Workspace overview' : active}</h1>
              <p>{descriptions[active]}</p>
            </div>
            <div className="date-chip"><span className="calendar-icon">▦</span> Monday – Saturday <span className="chip-muted">· Sunday closed</span></div>
          </section>

          {isOverview ? (
            <>
              <section className="metric-grid" aria-label="Project foundation summary">
                <article className="metric-card"><div className="metric-top"><span>INITIAL FACILITIES</span><span className="metric-icon teal">▤</span></div><div className="metric-value">04</div><div className="metric-note">Two labs · one seminar hall · one auditorium</div></article>
                <article className="metric-card"><div className="metric-top"><span>BOOKING DAYS</span><span className="metric-icon violet">▦</span></div><div className="metric-value">06</div><div className="metric-note">Monday through Saturday</div></article>
                <article className="metric-card"><div className="metric-top"><span>DATABASE</span><span className="metric-icon blue">◈</span></div><div className="metric-value metric-word">PostgreSQL</div><div className="metric-note">Local development first · Supabase deferred</div></article>
                <article className="metric-card"><div className="metric-top"><span>FIRST DEPLOYMENT</span><span className="metric-icon orange">↗</span></div><div className="metric-value metric-word">Vercel</div><div className="metric-note">Preview deployment is an early milestone</div></article>
              </section>

              <section className="content-panel facility-panel">
                <div className="panel-heading">
                  <div><div className="panel-kicker">FACILITY DIRECTORY</div><h2>Initial college spaces</h2></div>
                  <span className="count-chip">4 locations</span>
                </div>
                <div className="facility-grid">
                  {initialFacilities.map((facility, index) => (
                    <article className="facility-card" key={facility.id}>
                      <div className={`facility-art art-${index + 1}`}><span className="art-code">{facility.shortCode}</span><span className="art-symbol">{['▦', '▤', '▣', '▥'][index]}</span></div>
                      <div className="facility-card-body">
                        <div className="facility-type">{facility.type}</div>
                        <h3>{facility.name}</h3>
                        <div className="facility-meta"><span className="setup-indicator" /> {facility.setupNote}</div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="lower-grid">
                <article className="content-panel info-panel">
                  <div className="panel-kicker">CURRENT FOUNDATION</div>
                  <h2>What is ready now</h2>
                  <ul className="status-list">
                    <li><span className="status-check">✓</span> React + Vite application shell</li>
                    <li><span className="status-check">✓</span> Initial facility directory</li>
                    <li><span className="status-check">✓</span> Local PostgreSQL connection structure</li>
                    <li><span className="status-pending">○</span> Authentication and booking modules not yet built</li>
                  </ul>
                </article>
                <article className="content-panel info-panel">
                  <div className="panel-kicker">IMPORTANT NOTE</div>
                  <h2>No live booking data yet</h2>
                  <p className="panel-copy">This is the project foundation, not a working reservation system. Facility capacities, equipment, availability and booking policies must be configured before real requests can be accepted.</p>
                  <button className="secondary-button" type="button" onClick={() => setActive('Facilities')}>Review initial facilities <span>→</span></button>
                </article>
              </section>
            </>
          ) : (
            <section className="content-panel placeholder-panel">
              <div className="placeholder-icon">✦</div>
              <div className="panel-kicker">PLANNED MODULE</div>
              <h2>{active} is not implemented yet</h2>
              <p>{descriptions[active]}</p>
              <p className="placeholder-footnote">This section is intentionally a placeholder. It will be developed and tested in a separate, reviewable patch.</p>
              <button className="secondary-button" type="button" onClick={() => setActive('Overview')}>Return to overview <span>→</span></button>
            </section>
          )}

          <footer className="page-footer"><span>College Facility Management System</span><span>Project foundation · Not for live reservations</span></footer>
        </div>
      </main>
    </div>
  );
}
