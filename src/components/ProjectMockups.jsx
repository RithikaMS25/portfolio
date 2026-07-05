/**
 * Lightweight fake-UI mockups rendered in HTML/CSS — stand in for real product
 * screenshots (browser chrome + a believable dashboard) so project panels never
 * look empty. Swap out for real screenshots any time by passing project.image.
 */

export function TicketAutomationMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <div className="flex items-center gap-1.5 border-b border-ink-950/10 bg-ivory px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ink-950/40">TicketFlow AI</span>
      </div>
      <div className="grid flex-1 grid-cols-4 gap-3 p-4">
        {['Total', 'Resolved', 'In Progress', 'Avg. Time'].map((label, i) => (
          <div key={label} className="rounded-lg border border-ink-950/10 bg-white p-2.5">
            <p className="font-mono text-[8px] uppercase text-ink-950/40">{label}</p>
            <p className="mt-1 font-display text-sm font-semibold text-ink-950">
              {['1,248', '1,032', '156', '2.4h'][i]}
            </p>
          </div>
        ))}
        <div className="col-span-2 rounded-lg border border-ink-950/10 bg-white p-3">
          <p className="mb-2 font-mono text-[8px] uppercase text-ink-950/40">Ticket Distribution</p>
          <div className="flex h-16 items-end gap-1.5">
            {[40, 65, 30, 80, 55, 45, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-rust/50"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-2 rounded-lg border border-ink-950/10 bg-white p-3">
          <p className="mb-2 font-mono text-[8px] uppercase text-ink-950/40">Category Prediction</p>
          {['Billing', 'Technical', 'Account', 'General'].map((c, i) => (
            <div key={c} className="mb-1.5 flex items-center gap-2">
              <span className="w-14 font-mono text-[8px] text-ink-950/50">{c}</span>
              <div className="h-1.5 flex-1 rounded-full bg-ink-950/5">
                <div
                  className="h-full rounded-full bg-sage/60"
                  style={{ width: `${[42, 28, 18, 12][i]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogManagementMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <div className="flex items-center gap-1.5 border-b border-ink-950/10 bg-ivory px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ink-950/40">BlogAdmin</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3 p-4">
        <div className="rounded-lg border border-ink-950/10 bg-white p-3">
          <p className="font-mono text-[8px] uppercase text-ink-950/40">Signed in as</p>
          <p className="mt-1 font-display text-xs font-semibold text-ink-950">admin@blog</p>
          <div className="mt-3 space-y-1.5">
            {['Posts', 'Users', 'Comments'].map((item) => (
              <div key={item} className="rounded bg-ink-950/5 px-2 py-1 font-mono text-[8px] text-ink-950/50">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2 space-y-2 rounded-lg border border-ink-950/10 bg-white p-3">
          <p className="mb-1 font-mono text-[8px] uppercase text-ink-950/40">Recent Posts</p>
          {['Getting started with JDBC', 'Auth flows in Java', 'CRUD best practices'].map((t) => (
            <div key={t} className="flex items-center justify-between rounded bg-ink-950/[0.03] px-2 py-1.5">
              <span className="font-body text-[9px] text-ink-950/70">{t}</span>
              <span className="font-mono text-[7px] text-sage">Published</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PeerTutorMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-ink-900">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-950 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ivory/40">PeerTutor</span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3 p-4">
        {['Priya · Python', 'Arjun · DBMS', 'Meera · React', 'Karthik · DSA'].map((t) => (
          <div key={t} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <span className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-rust/60 to-gold/60" />
            <div>
              <p className="font-body text-[9px] font-semibold text-ivory">{t}</p>
              <p className="font-mono text-[7px] text-sage">Online now</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SmartIrrigationMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <div className="flex items-center gap-1.5 border-b border-ink-950/10 bg-ivory px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ink-950/40">FieldSense IoT</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3 p-4">
        {['Soil Moisture', 'Temp', 'Pump'].map((label, i) => (
          <div key={label} className="rounded-lg border border-ink-950/10 bg-white p-2.5 text-center">
            <p className="font-mono text-[8px] uppercase text-ink-950/40">{label}</p>
            <p className="mt-1 font-display text-sm font-semibold text-sage">
              {['62%', '28°C', 'Auto'][i]}
            </p>
          </div>
        ))}
        <div className="col-span-3 rounded-lg border border-ink-950/10 bg-white p-3">
          <p className="mb-2 font-mono text-[8px] uppercase text-ink-950/40">Moisture — 24h</p>
          <div className="flex h-14 items-end gap-1.5">
            {[35, 40, 55, 60, 48, 62, 58, 65, 61, 70].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-sage/50" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SeminarHallMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-ink-900">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-950 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ivory/40">HallBooking API</span>
      </div>
      <div className="flex-1 space-y-1.5 p-4">
        <p className="mb-2 font-mono text-[8px] uppercase text-ivory/35">GET /api/halls/availability</p>
        {['Hall A · 9:00–11:00', 'Hall B · 11:00–13:00', 'Hall C · 14:00–16:00'].map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded bg-white/[0.03] px-2.5 py-1.5">
            <span className="font-body text-[9px] text-ivory/70">{t}</span>
            <span className={`font-mono text-[7px] ${i === 1 ? 'text-rust' : 'text-sage'}`}>
              {i === 1 ? 'Booked' : 'Available'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioWebsiteMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-ink-950">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-900 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ivory/40">rms.dev</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-4">
        <span className="font-display text-lg font-bold tracking-tightest text-ivory">RMS.</span>
        <div className="flex gap-1.5">
          {['#E67E22', '#D4A017', '#8BA888'].map((c) => (
            <span key={c} className="h-2 w-8 rounded-full" style={{ backgroundColor: c, opacity: 0.6 }} />
          ))}
        </div>
        <p className="font-mono text-[8px] text-ivory/30">React · GSAP · Framer Motion</p>
      </div>
    </div>
  );
}

export function CareerForgeMockup() {
  return (
    <div className="flex h-full w-full flex-col bg-ink-900">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-950 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/60" />
        <span className="ml-3 font-mono text-[10px] text-ivory/40">CareerForge</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3 p-4">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="font-mono text-[8px] uppercase text-ivory/35">Welcome back</p>
          <p className="mt-1 font-display text-sm font-semibold text-ivory">Rithika 👋</p>
          <div className="mt-3 space-y-1.5">
            {['Dashboard', 'Practice', 'Mock Tests', 'Resources'].map((item) => (
              <div key={item} className="rounded bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-ivory/50">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="mb-2 font-mono text-[8px] uppercase text-ivory/35">Progress Overview</p>
          <div className="flex h-16 items-end gap-1">
            {[30, 45, 40, 60, 55, 75, 68, 82].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-gold/50" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['Problems Solved', 'Streak', 'Rank'].map((label, i) => (
              <div key={label} className="rounded bg-white/[0.04] p-2">
                <p className="font-mono text-[7px] uppercase text-ivory/35">{label}</p>
                <p className="mt-0.5 font-display text-xs font-semibold text-ivory">
                  {['320', '100 Days', 'Top 12%'][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
