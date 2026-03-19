import React, { useState } from 'react';

export default function ManualEntryModal({ onConfirm, onCancel }) {
  const [food, setFood] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('serving');

  return (
    <div className="scanner-overlay">
      <div className="scanner-modal">
        <div className="scanner-header">
          <h2>Add Food Manually</h2>
          <button className="btn-icon" onClick={onCancel}>✕</button>
        </div>

        <div className="input-group" style={{ marginBottom: '12px' }}>
          <label>Food Description</label>
          <input
            type="text"
            placeholder="e.g. grilled chicken breast, banana, oatmeal..."
            value={food}
            onChange={e => setFood(e.target.value)}
            className="qty-input"
            style={{ width: '100%' }}
            autoFocus
          />
        </div>

        <div className="quantity-row">
          <div className="input-group">
            <label>Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              min="0.1"
              step="0.5"
              className="qty-input"
            />
          </div>
          <div className="input-group">
            <label>Unit</label>
            <select value={unit} onChange={e => setUnit(e.target.value)} className="unit-select">
              <option value="serving">serving</option>
              <option value="g">g</option>
              <option value="oz">oz</option>
              <option value="ml">ml</option>
              <option value="cup">cup</option>
              <option value="tbsp">tbsp</option>
              <option value="tsp">tsp</option>
              <option value="piece">piece</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button
            className="btn-primary"
            onClick={() => onConfirm(food, parseFloat(quantity) || 1, unit)}
            disabled={!food.trim() || !quantity || parseFloat(quantity) <= 0}
          >
            Calculate with Claude
          </button>
        </div>
      </div>
    </div>
  );
}
