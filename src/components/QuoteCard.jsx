import React, { useMemo, useState } from 'react';

export default function QuoteCard({ data, badge }) {
  const [showContext, setShowContext] = useState(false);

  const dateLabel = useMemo(() => {
    if (!data?.date) return '';
    const d = new Date(data.date);
    return d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }, [data?.date]);

  return (
    <div className="card">
      <div className="cardTop">
        <div>
          <div className="badge">{badge}</div>
          <h2 className="cardTitle">{dateLabel}</h2>
        </div>
      </div>

      <blockquote className="quote">“{data?.quote || 'Not generated yet.'}”</blockquote>

      <div className="actions">
        <button className="btnGhost" onClick={() => setShowContext(v => !v)}>
          {showContext ? 'Hide Context' : 'Show Context'}
        </button>
      </div>

      {showContext && (
        <div className="context">
          <h3>Historical Context</h3>
          <p>{data?.context || 'No context available.'}</p>
          <h3>Note</h3>
          <p className="muted">{data?.note || '-'}</p>
        </div>
      )}
    </div>
  );
}
