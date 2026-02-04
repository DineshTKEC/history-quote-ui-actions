import React from 'react';

export default function Skeleton({ lines = 6 }) {
  return (
    <div className="skeleton">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skLine" style={{ width: `${80 + (i % 3) * 7}%` }} />
      ))}
    </div>
  );
}
