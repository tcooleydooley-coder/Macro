import React, { useState } from 'react';
import { getGoals, saveGoals } from '../utils/storage';

export default function GoalsModal({ onClose }) {
  const [goals, setGoals] = useState(getGoals());

  const update = (field, val) => setGoals(g => ({ ...g, [field]: parseFloat(val) || 0 }));

  const handleSave = () => {
    saveGoals(goals);
    onClose();
  };

  return (
    <div className="scanner-overlay">
      <div className="scanner-modal">
        <div className="scanner-header">
          <h2>Daily Goals</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>

        {[
          { field: 'calories', label: 'Calories', unit: 'kcal' },
          { field: 'protein', label: 'Protein', unit: 'g' },
          { field: 'carbs', label: 'Carbs', unit: 'g' },
          { field: 'fat', label: 'Fat', unit: 'g' },
        ].map(({ field, label, unit }) => (
          <div className="input-group" key={field} style={{ marginBottom: '12px' }}>
            <label>{label} ({unit})</label>
            <input
              type="number"
              value={goals[field]}
              onChange={e => update(field, e.target.value)}
              className="qty-input"
              style={{ width: '100%' }}
              min="0"
            />
          </div>
        ))}

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Goals</button>
        </div>
      </div>
    </div>
  );
}
