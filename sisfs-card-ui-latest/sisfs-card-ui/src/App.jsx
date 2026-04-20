import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import PlanCards from './components/PlanCards';
import LeadsTable from './components/LeadsTable';
import InventoryCards from './components/InventoryCards';

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Header />
        <StatsGrid />
        <div className="content-grid">
          <div className="left-column">
            <PlanCards />
            <LeadsTable />
          </div>
          <div className="right-column">
            <section className="section-block card finance-card">
              <div className="section-header">
                <div>
                  <h3>Finance Approval Overview</h3>
                  <p>Fast snapshot for customer conversion.</p>
                </div>
              </div>

              <div className="finance-ring">
                <div className="ring-center">
                  <strong>78%</strong>
                  <span>Approval Rate</span>
                </div>
              </div>

              <div className="finance-stats">
                <div className="soft-panel"><span>Approved</span><strong>412</strong></div>
                <div className="soft-panel"><span>Under Review</span><strong>91</strong></div>
                <div className="soft-panel"><span>Rejected</span><strong>24</strong></div>
              </div>
            </section>
            <InventoryCards />
          </div>
        </div>
      </main>
    </div>
  );
}
