import React, { useEffect, useMemo, useState } from 'react';
import { fetchHistory, fetchToday } from './api/quoteApi';
import Header from './components/Header';
import QuoteCard from './components/QuoteCard';
import HistoryList from './components/HistoryList';
import Skeleton from './components/Skeleton';
import './styles.css';

export default function App() {
  const [today, setToday] = useState(null);
  const [historyMap, setHistoryMap] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  async function loadAll() {
    try {
      setErr('');
      setLoading(true);
      const [t, h] = await Promise.all([fetchToday(), fetchHistory()]);
      setToday(t);
      setHistoryMap(h || {});
      setSelectedDate(t?.date || Object.keys(h || {})[0] || null);
    } catch (e) {
      setErr(e?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAll(); }, []);

  const historyList = useMemo(() => {
    const entries = Object.entries(historyMap || {}).map(([date, item]) => ({ date, ...item }));
    entries.sort((a, b) => (a.date < b.date ? 1 : -1));
    if (!query.trim()) return entries;
    const q = query.toLowerCase();
    return entries.filter(x =>
      (x.quote || '').toLowerCase().includes(q) ||
      (x.context || '').toLowerCase().includes(q) ||
      (x.date || '').toLowerCase().includes(q)
    );
  }, [historyMap, query]);

  const selected = useMemo(() => {
    if (!selectedDate) return today;
    return historyMap?.[selectedDate] || today;
  }, [selectedDate, historyMap, today]);

  const isTodaySelected = selectedDate === today?.date;

  return (
    <div className="app">
      <div className="bg-blur" />
      <Header subtitle="AI-generated quote inspired by historical context" onRefresh={loadAll} loading={loading} />

      <main className="layout">
        <section className="panel left">
          <div className="panelHeader">
            <h2>History</h2>
            <div className="searchWrap">
              <input
                className="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search quotes, context, dates..."
              />
            </div>
          </div>

          {loading ? (
            <div className="list"><Skeleton lines={8} /></div>
          ) : err ? (
            <div className="errorBox">
              <p className="errorTitle">Couldn’t load data</p>
              <p className="errorText">{err}</p>
              <button className="btn" onClick={loadAll}>Retry</button>
            </div>
          ) : (
            <HistoryList items={historyList} selectedDate={selectedDate} todayDate={today?.date} onSelect={setSelectedDate} />
          )}
        </section>

        <section className="panel right">
          {loading ? (
            <div className="card"><Skeleton lines={10} /></div>
          ) : (
            <QuoteCard data={selected} badge={isTodaySelected ? 'TODAY' : 'ARCHIVE'} />
          )}
        </section>
      </main>

      <footer className="footer">
        <span>API: <code>/quote/today</code> and <code>/quote/history</code></span>
      </footer>
    </div>
  );
}
