import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export default function BarcodeScanner({ onDetected, onClose }) {
  const scannerRef = useRef(null);
  const [error, setError] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const scannerId = 'qr-reader';
    const html5QrCode = new Html5Qrcode(scannerId);
    scannerRef.current = html5QrCode;

    html5QrCode
      .start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 280, height: 180 } },
        (decodedText) => {
          html5QrCode.stop().catch(() => {});
          onDetected(decodedText);
        },
        () => {}
      )
      .then(() => setStarted(true))
      .catch((err) => setError(`Camera error: ${err}`));

    return () => {
      if (html5QrCode.isScanning) {
        html5QrCode.stop().catch(() => {});
      }
    };
  }, [onDetected]);

  return (
    <div className="scanner-overlay">
      <div className="scanner-modal">
        <div className="scanner-header">
          <h2>Scan Barcode</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <p className="scanner-hint">Point your camera at a food product barcode</p>
        {error ? (
          <div className="error-box">{error}</div>
        ) : (
          !started && <p className="scanner-loading">Starting camera…</p>
        )}
        <div id="qr-reader" style={{ width: '100%' }} />
      </div>
    </div>
  );
}
