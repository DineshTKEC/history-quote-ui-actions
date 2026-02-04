import React from 'react';

export default function Header({ subtitle, onRefresh, loading }) {
  return (
    <header className="topbar">
      <div>
        <h1>Historic Quote of the Day</h1>
        <p className="muted">{subtitle}</p>
      </div>
      <button className="btn" onClick={onRefresh} disabled={loading}>
        {loading ? 'Refreshing...' : 'Refresh'}
      </button>
    </header>
  );
}
