import React, { useState } from 'react';

export default function QuantityModal({ product, onConfirm, onCancel }) {
  const [quantity, setQuantity] = useState('100');
  const [unit, setUnit] = useState('g');

  const isScanned = !!product?.barcode;
  const servingSize = product?.serving_size;

  return (
    <div className="scanner-overlay">
      <div className="scanner-modal">
        <div className="scanner-header">
          <h2>How much did you eat?</h2>
          <button className="btn-icon" onClick={onCancel}>✕</button>
        </div>

        <div className="product-info-card">
          <p className="product-name">{product?.product_name || product?.name || 'Food item'}</p>
          {product?.brands && <p className="product-brand">{product.brands}</p>}
          {servingSize && (
            <p className="product-serving">Serving size: {servingSize}</p>
          )}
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
              <option value="g">g</option>
              <option value="oz">oz</option>
              <option value="ml">ml</option>
              <option value="fl oz">fl oz</option>
              <option value="cup">cup</option>
              <option value="tbsp">tbsp</option>
              <option value="tsp">tsp</option>
              <option value="serving">serving</option>
              <option value="piece">piece</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button
            className="btn-primary"
            onClick={() => onConfirm(parseFloat(quantity) || 100, unit)}
            disabled={!quantity || parseFloat(quantity) <= 0}
          >
            Calculate Macros
          </button>
        </div>
      </div>
    </div>
  );
}
