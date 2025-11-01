import { useState } from "react";
import "./App.css";

const pipValues = {
  WTI: 0.1,
  XAUUSD: 0.1,
  GBPUSD: 0.1,
  USDJPY: 0.0667,
  GBPJPY: 0.0684,
} as const;

type Asset = keyof typeof pipValues;

export default function LotSizeCalculator() {
  const [asset, setAsset] = useState<Asset>("GBPUSD");
  const [riskUsd, setRiskUsd] = useState<string>("");
  const [stopLossPips, setStopLossPips] = useState<string>("");
  const [lotSize, setLotSize] = useState<string | null>(null);

  const calculateLotSize = () => {
    const risk = parseFloat(riskUsd);
    const sl = parseFloat(stopLossPips);

    if (!risk || !sl || sl === 0) {
      alert("Please enter valid values");
      return;
    }

    const pipValue = pipValues[asset];
    const result = risk / (sl * pipValue * 100);
    setLotSize(result.toFixed(2));
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Lot Size Calculator</h1>

        <div className="form">
          <div className="form-group">
            <label>Asset</label>
            <select
              value={asset}
              onChange={(e) => setAsset(e.target.value as Asset)}
              className="input"
            >
              <option value="GBPUSD">GBP/USD</option>
              <option value="USDJPY">USD/JPY</option>
              <option value="GBPJPY">GBP/JPY</option>
              <option value="XAUUSD">XAU/USD (Gold)</option>
              <option value="WTI">WTI (Oil)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Risk (USD)</label>
            <input
              type="number"
              placeholder="e.g., 100"
              value={riskUsd}
              onChange={(e) => setRiskUsd(e.target.value)}
              className="input"
            />
          </div>

          <div className="form-group">
            <label>Stop Loss (pips)</label>
            <input
              type="number"
              placeholder="e.g., 50"
              value={stopLossPips}
              onChange={(e) => setStopLossPips(e.target.value)}
              className="input"
            />
          </div>

          <button onClick={calculateLotSize} className="button">
            Calculate Lot Size
          </button>

          {lotSize !== null && (
            <div className="result">
              <p>
                <span className="result-label">Lot Size: </span>
                <span className="result-value">{lotSize}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
