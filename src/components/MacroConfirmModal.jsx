import React from 'react';

export default function MacroConfirmModal({ macros, onAdd, onCancel }) {
  return (
    <div className="scanner-overlay">
      <div className="scanner-modal">
        <div className="scanner-header">
          <h2>Confirm Macros</h2>
          <button className="btn-icon" onClick={onCancel}>✕</button>
        </div>

        <p className="product-name">{macros.name}</p>

        <div className="macro-confirm-grid">
          <div className="macro-confirm-item cal">
            <span className="macro-confirm-value">{Math.round(macros.calories)}</span>
            <span className="macro-confirm-label">Calories</span>
          </div>
          <div className="macro-confirm-item prot">
            <span className="macro-confirm-value">{macros.protein?.toFixed(1)}g</span>
            <span className="macro-confirm-label">Protein</span>
          </div>
          <div className="macro-confirm-item carb">
            <span className="macro-confirm-value">{macros.carbs?.toFixed(1)}g</span>
            <span className="macro-confirm-label">Carbs</span>
          </div>
          <div className="macro-confirm-item fat">
            <span className="macro-confirm-value">{macros.fat?.toFixed(1)}g</span>
            <span className="macro-confirm-label">Fat</span>
          </div>
        </div>

        <p className="confirm-caption">Claude calculated these macros. Add them to today's log?</p>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn-primary" onClick={onAdd}>Add to Log</button>
        </div>
      </div>
    </div>
  );
}
