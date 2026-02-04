import React from 'react';

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
}

export default function HistoryList({ items, selectedDate, todayDate, onSelect }) {
  return (
    <div className="list">
      {items.length === 0 ? (
        <div className="empty">No results found.</div>
      ) : (
        items.map((x) => {
          const active = x.date === selectedDate;
          const isToday = x.date === todayDate;
          return (
            <button key={x.date} className={`listItem ${active ? 'active' : ''}`} onClick={() => onSelect(x.date)}>
              <div className="row">
                <span className="date">{formatDate(x.date)}</span>
                {isToday && <span className="pill">Today</span>}
              </div>
              <div className="preview">{(x.quote || 'No quote').slice(0, 90)}{(x.quote || '').length > 90 ? '…' : ''}</div>
            </button>
          );
        })
      )}
    </div>
  );
}
