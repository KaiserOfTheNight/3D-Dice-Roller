export default function ControlsPanel({ 
  inputVal, 
  setInputVal, 
  handleRoll, 
  restFlat, 
  setRestFlat, 
  rotX, 
  setRotX, 
  rotY, 
  setRotY 
}) {
  return (
    <div className="controls-panel">
      <h2>Controls</h2>

      <div>
        <span className="field-label">Target Number (0 = random)</span>
        <input
          type="number"
          className="number-input"
          value={inputVal}
          min={0}
          max={6}
          onChange={(e) => {
            let v = Math.min(6, Math.max(0, Number(e.target.value)));
            setInputVal(v);
          }}
        />
      </div>

      <button className="roll-btn" onClick={handleRoll}>
        Roll It!
      </button>

      <label className="flat-toggle">
        <input
          type="checkbox"
          checked={restFlat}
          onChange={(e) => setRestFlat(e.target.checked)}
        />
        <div className="toggle-track">
          <div className="toggle-thumb" />
        </div>
        <span className="toggle-label">Rest Flat</span>
      </label>

      <div className="slider-group">
        <div className="slider-row">
          <div className="slider-meta">
            <span className="field-label">Rotate X</span>
            <span className="slider-val">{rotX}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={rotX}
            onChange={(e) => setRotX(Number(e.target.value))}
          />
        </div>
        <div className="slider-row">
          <div className="slider-meta">
            <span className="field-label">Rotate Y</span>
            <span className="slider-val">{rotY}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={rotY}
            onChange={(e) => setRotY(Number(e.target.value))}
          />
        </div>
      </div>

      <p style={{ fontSize: "0.7rem", color: "var(--muted)", lineHeight: 1.6 }}>
        Click any die individually to roll it, or use the button above to roll all four at once.
      </p>
    </div>
  );
}