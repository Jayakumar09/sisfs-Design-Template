import React from 'react';

const items = ['Dashboard', 'Leads', 'Solar Plans', 'Installations', 'Payments', 'Vendors', 'Inventory', 'Service'];

export default function Sidebar() {
  return (
    <aside className="sidebar card glass">
      <div>
        <div className="brand-mark">⚡</div>
        <h1>SISFS</h1>
        <p>Smart Financing UI</p>
      </div>

      <nav className="nav-list">
        {items.map((item, index) => (
          <button key={item} className={`nav-item ${index === 0 ? 'active' : ''}`}>
            <span>{item}</span>
          </button>
        ))}
      </nav>

      <div className="side-footer soft-panel">
        <strong>GreenHybridPower</strong>
        <span>Modern card dashboard prototype</span>
      </div>
    </aside>
  );
}
