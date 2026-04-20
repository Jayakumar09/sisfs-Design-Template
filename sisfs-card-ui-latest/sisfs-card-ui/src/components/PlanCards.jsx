import React from 'react';
import { solarPlans } from '../data/mockData';

export default function PlanCards() {
  return (
    <section className="section-block card">
      <div className="section-header">
        <div>
          <h3>Featured Solar Plans</h3>
          <p>Latest card layout for customer-facing plan selection.</p>
        </div>
        <button className="ghost-btn">View All Plans</button>
      </div>

      <div className="plans-grid">
        {solarPlans.map((plan) => (
          <article key={plan.name} className="plan-card">
            <span className="tag">{plan.tag}</span>
            <h4>{plan.name}</h4>
            <div className="price-line">{plan.price}</div>
            <div className="plan-meta">
              <div><span>Capacity</span><strong>{plan.capacity}</strong></div>
              <div><span>EMI</span><strong>{plan.emi}</strong></div>
              <div><span>Savings</span><strong>{plan.savings}</strong></div>
            </div>
            <button className="primary-btn full-width">Select Plan</button>
          </article>
        ))}
      </div>
    </section>
  );
}
