import React from 'react';

export default function Header() {
  return (
    <header className="topbar card glass">
      <div>
        <h2>Welcome back, Admin</h2>
        <p>Track leads, solar plans, finance approvals, and installations in one place.</p>
      </div>

      <div className="topbar-actions">
        <input className="search-box" placeholder="Search leads, plans, payments..." />
        <button className="primary-btn">+ Add New Lead</button>
      </div>
    </header>
  );
}
