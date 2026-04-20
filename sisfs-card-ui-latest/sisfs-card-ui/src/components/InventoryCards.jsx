import React from 'react';
import { inventory } from '../data/mockData';

export default function InventoryCards() {
  return (
    <section className="section-block card">
      <div className="section-header">
        <div>
          <h3>Inventory Snapshot</h3>
          <p>Latest stacked card style for stock, new arrivals, and offers.</p>
        </div>
        <button className="ghost-btn">Manage Stock</button>
      </div>

      <div className="inventory-list">
        {inventory.map((item) => (
          <div key={item.item} className="inventory-card soft-panel">
            <div>
              <h4>{item.item}</h4>
              <p>{item.brand}</p>
            </div>
            <div>
              <span className="muted-label">Price</span>
              <strong>{item.price}</strong>
            </div>
            <div>
              <span className="muted-label">Stock</span>
              <strong>{item.stock}</strong>
            </div>
            <span className="tag alt">{item.badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
