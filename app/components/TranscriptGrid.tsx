'use client';

import { useMemo, useState } from 'react';
import { EPISODES } from '../data/episodes';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

export default function TranscriptGrid() {
  const [query, setQuery] = useState('');

  // Latest first, with a precomputed search string (title, guest, "ep 42", "042", "42")
  const items = useMemo(
    () =>
      [...EPISODES].reverse().map(ep => {
        const label = String(ep.num).padStart(3, '0');
        return { ep, label, hay: norm(`${ep.title} ${ep.guest}`) };
      }),
    []
  );

  const q = norm(query);
  // "ep" and "episode" are just labels. A number matches that exact episode (3 -> Ep 3, not 30 to 39) or a whole number in the title.
  const terms = q.split(' ').filter(t => t && t !== 'ep' && t !== 'episode');
  const matches = (i: (typeof items)[number], t: string) => (/^\d+$/.test(t) ? i.ep.num === Number(t) || i.hay.split(' ').includes(t) : i.hay.includes(t));
  const shown = terms.length ? items.filter(i => terms.every(t => matches(i, t))) : items;

  return (
    <>
      <div className="tx-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by title, guest or episode number"
          aria-label="Search transcripts"
        />
      </div>
      <div className="tx-count mono" aria-live="polite">
        {terms.length ? `${shown.length} of ${items.length} episodes` : `${items.length} episodes`}
      </div>

      {shown.length ? (
        <div className="tx-grid">
          {shown.map(({ ep, label }) => (
            <a key={ep.num} className="tx-card" href="#" aria-label={`Transcript for episode ${label}: ${ep.title}`}>
              <img src={`https://i.ytimg.com/vi/${ep.youtubeId}/mqdefault.jpg`} alt="" className="tx-bg" loading="lazy" decoding="async" />
              <div className="tx-shade" aria-hidden="true"></div>
              <div className="tx-num mono">EP-{label}</div>
              <div className="tx-title">{ep.title}</div>
              {ep.guest && <div className="tx-guest">with {ep.guest}</div>}
              <div className="tx-foot mono">
                <span>{ep.duration}</span>
                <span className="tx-read">Read →</span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="tx-empty">No episodes match &ldquo;{query}&rdquo;. Try a different title, guest or number.</p>
      )}
    </>
  );
}
