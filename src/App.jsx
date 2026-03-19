import React, { useState, useCallback } from 'react';
import MacroRing from './components/MacroRing';
import BarcodeScanner from './components/BarcodeScanner';
import QuantityModal from './components/QuantityModal';
import MacroConfirmModal from './components/MacroConfirmModal';
import ManualEntryModal from './components/ManualEntryModal';
import GoalsModal from './components/GoalsModal';
import { getTodayLog, addEntry, removeEntry, getTotals, getGoals } from './utils/storage';
import { lookupBarcode } from './utils/openFoodFacts';
import { calculateMacros, calculateMacrosFromProduct } from './utils/claude';
import './App.css';

const MODAL = {
  NONE: 'NONE',
  SCANNER: 'SCANNER',
  QUANTITY: 'QUANTITY',
  CONFIRM: 'CONFIRM',
  MANUAL: 'MANUAL',
  GOALS: 'GOALS',
};

export default function App() {
  const [modal, setModal] = useState(MODAL.NONE);
  const [log, setLog] = useState(getTodayLog());
  const [goals, setGoals] = useState(getGoals());
  const [scannedProduct, setScannedProduct] = useState(null);
  const [pendingMacros, setPendingMacros] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const totals = getTotals(log);

  const refreshLog = () => setLog(getTodayLog());

  const showStatus = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const showError = (msg) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(''), 4000);
  };

  // --- Barcode flow ---
  const handleBarcodeDetected = useCallback(async (barcode) => {
    setModal(MODAL.NONE);
    setLoading(true);
    setStatusMsg('Looking up product…');
    try {
      const product = await lookupBarcode(barcode);
      setScannedProduct({ ...product, barcode });
      setModal(MODAL.QUANTITY);
    } catch {
      showError('Product not found. Try manual entry.');
    } finally {
      setLoading(false);
      setStatusMsg('');
    }
  }, []);

  const handleQuantityConfirm = async (quantity, unit) => {
    setModal(MODAL.NONE);
    setLoading(true);
    setStatusMsg('Calculating macros with Claude…');
    try {
      const macros = await calculateMacrosFromProduct(scannedProduct, quantity, unit);
      setPendingMacros(macros);
      setModal(MODAL.CONFIRM);
    } catch (e) {
      showError('Failed to calculate macros: ' + e.message);
    } finally {
      setLoading(false);
      setStatusMsg('');
    }
  };

  // --- Manual flow ---
  const handleManualConfirm = async (food, quantity, unit) => {
    setModal(MODAL.NONE);
    setLoading(true);
    setStatusMsg('Calculating macros with Claude…');
    try {
      const macros = await calculateMacros(food, `${quantity} ${unit}`);
      setPendingMacros(macros);
      setModal(MODAL.CONFIRM);
    } catch (e) {
      showError('Failed to calculate macros: ' + e.message);
    } finally {
      setLoading(false);
      setStatusMsg('');
    }
  };

  // --- Confirm & add to log ---
  const handleAddToLog = () => {
    addEntry(pendingMacros);
    refreshLog();
    setPendingMacros(null);
    setModal(MODAL.NONE);
    showStatus("Added to today's log!");
  };

  const handleRemove = (id) => {
    const updated = removeEntry(id);
    setLog(updated);
  };

  const handleGoalsClose = () => {
    setGoals(getGoals());
    setModal(MODAL.NONE);
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div>
          <h1 className="app-title">MacroTracker</h1>
          <p className="app-date">{today}</p>
        </div>
        <button className="btn-goals" onClick={() => setModal(MODAL.GOALS)}>Goals</button>
      </header>

      {/* Status / Error toast */}
      {statusMsg && <div className="toast toast-info">{statusMsg}</div>}
      {errorMsg && <div className="toast toast-error">{errorMsg}</div>}
      {loading && (
        <div className="loading-bar">
          <div className="loading-bar-inner" />
        </div>
      )}

      {/* Macro summary rings */}
      <section className="summary-card">
        <div className="rings-row">
          <MacroRing label="Calories" value={totals.calories} goal={goals.calories} color="#f97316" />
          <MacroRing label="Protein" value={totals.protein} goal={goals.protein} color="#3b82f6" />
          <MacroRing label="Carbs" value={totals.carbs} goal={goals.carbs} color="#10b981" />
          <MacroRing label="Fat" value={totals.fat} goal={goals.fat} color="#a855f7" />
        </div>
        <div className="totals-row">
          <span>{Math.round(totals.calories)} / {goals.calories} kcal</span>
          <span className="remaining">
            {Math.max(0, goals.calories - Math.round(totals.calories))} remaining
          </span>
        </div>
      </section>

      {/* Add food buttons */}
      <div className="add-buttons">
        <button
          className="btn-scan"
          onClick={() => setModal(MODAL.SCANNER)}
          disabled={loading}
        >
          <span className="btn-icon-emoji">📷</span> Scan Barcode
        </button>
        <button
          className="btn-manual"
          onClick={() => setModal(MODAL.MANUAL)}
          disabled={loading}
        >
          <span className="btn-icon-emoji">✏️</span> Add Manually
        </button>
      </div>

      {/* Daily log */}
      <section className="log-section">
        <h2 className="log-title">Today's Log</h2>
        {log.length === 0 ? (
          <p className="log-empty">No food logged yet. Scan a barcode or add manually!</p>
        ) : (
          <ul className="log-list">
            {log.map(entry => (
              <li key={entry.id} className="log-item">
                <div className="log-item-main">
                  <div className="log-item-info">
                    <span className="log-item-name">{entry.name}</span>
                    <span className="log-item-time">
                      {new Date(entry.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="log-item-macros">
                    <span className="pill cal">{Math.round(entry.calories)} kcal</span>
                    <span className="pill prot">{entry.protein?.toFixed(1)}g P</span>
                    <span className="pill carb">{entry.carbs?.toFixed(1)}g C</span>
                    <span className="pill fat">{entry.fat?.toFixed(1)}g F</span>
                  </div>
                </div>
                <button className="btn-remove" onClick={() => handleRemove(entry.id)} title="Remove">✕</button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Modals */}
      {modal === MODAL.SCANNER && (
        <BarcodeScanner
          onDetected={handleBarcodeDetected}
          onClose={() => setModal(MODAL.NONE)}
        />
      )}
      {modal === MODAL.QUANTITY && scannedProduct && (
        <QuantityModal
          product={scannedProduct}
          onConfirm={handleQuantityConfirm}
          onCancel={() => setModal(MODAL.NONE)}
        />
      )}
      {modal === MODAL.CONFIRM && pendingMacros && (
        <MacroConfirmModal
          macros={pendingMacros}
          onAdd={handleAddToLog}
          onCancel={() => setModal(MODAL.NONE)}
        />
      )}
      {modal === MODAL.MANUAL && (
        <ManualEntryModal
          onConfirm={handleManualConfirm}
          onCancel={() => setModal(MODAL.NONE)}
        />
      )}
      {modal === MODAL.GOALS && (
        <GoalsModal onClose={handleGoalsClose} />
      )}
    </div>
  );
}
