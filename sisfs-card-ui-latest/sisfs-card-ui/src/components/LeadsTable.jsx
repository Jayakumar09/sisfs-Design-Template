import React from 'react';
import { leads } from '../data/mockData';

export default function LeadsTable() {
  return (
    <section className="section-block card">
      <div className="section-header">
        <div>
          <h3>Recent Leads</h3>
          <p>Clean admin card with status chips and quick scan layout.</p>
        </div>
        <button className="ghost-btn">Export</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.name}>
                <td>{lead.name}</td>
                <td>{lead.city}</td>
                <td>{lead.plan}</td>
                <td><span className="status-chip">{lead.status}</span></td>
                <td>{lead.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
