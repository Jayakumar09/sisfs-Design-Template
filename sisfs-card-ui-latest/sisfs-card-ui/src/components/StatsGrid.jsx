import React from 'react';
import { statCards } from '../data/mockData';

export default function StatsGrid() {
  return (
    <section className="stats-grid">
      {statCards.map((card) => (
        <div key={card.title} className="card stat-card">
          <div className="stat-top">
            <span className="muted-label">{card.title}</span>
            <span className={`trend-pill ${card.trend}`}>{card.change}</span>
          </div>
          <h3>{card.value}</h3>
          <p>{card.note}</p>
        </div>
      ))}
    </section>
  );
}
