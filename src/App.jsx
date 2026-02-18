import { useState, useEffect, useRef, useCallback } from "react";
import './styles/index.css';
import { NUM_DICE } from './utils/constants';
import { DieCube } from './utils/DieCube';
import ControlsPanel from './components/ControlsPanel';
import OutputPanel from './components/OutputPanel';

/* ─────────────────────────────────────────
   Main App
───────────────────────────────────────── */
export default function App() {
  const diceRefs = Array.from({ length: NUM_DICE }, () => useRef(null));
  const diceObjects = useRef([]);
  const dicefieldRef = useRef(null);

  const [inputVal, setInputVal] = useState(0);
  const [restFlat, setRestFlat] = useState(false);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [results, setResults] = useState([]);
  const [rolling, setRolling] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const getFlat = useCallback(() => restFlat, [restFlat]);

  const showResult = useCallback((val) => {
    if (val === "Rolling...") {
      setRolling(true);
      setResults([]);
    } else {
      // collect after all dice finish
      setTimeout(() => {
        const vals = diceObjects.current.map((d) => d.lastRoll);
        setResults(vals);
        setRolling(false);
      }, 50);
    }
  }, []);

  const beforeRoll = useCallback(() => {
    setRotX(0);
    setRotY(0);
  }, []);

  /* init dice objects after mount */
  useEffect(() => {
    if (initialized) return;
    diceObjects.current = diceRefs.map((ref) => {
      const dc = DieCube(ref.current, {
        cb: { getFlat, showResult, beforeRoll },
        rf: restFlat,
      });
      dc.show(0);
      return dc;
    });
    setInitialized(true);
  }, []);

  /* sync restFlat into dice */
  useEffect(() => {
    diceObjects.current.forEach((d) => {
      if (d) d.setFlat = () => restFlat;
    });
  }, [restFlat]);

  /* manual rotation sliders */
  useEffect(() => {
    diceObjects.current.forEach((d) => {
      if (d) d.goXY(rotX, rotY);
    });
  }, [rotX, rotY]);

  const animateDiceField = () => {
    const df = dicefieldRef.current;
    if (!df) return;
    df.style.transition = "none";
    df.style.top = "-120%";
    df.style.transform = "scale(0.01)";
    setTimeout(() => {
      df.style.transition = "all 0.8s cubic-bezier(.78,.34,.68,1.3)";
      df.style.top = "20px";
      df.style.transform = "scale(1) translateZ(1px)";
    }, 100);
  };

  const handleRoll = () => {
    const val = Math.min(6, Math.max(0, Number(inputVal)));
    animateDiceField();
    diceObjects.current.forEach((d) => d.roll(val));
  };

  const total = results.length === NUM_DICE ? results.reduce((a, b) => a + b, 0) : null;

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div>
          <h1>3D Dice Roll</h1>
          <div className="subtitle">DieCube Factory Function · Pure CSS 3D</div>
        </div>
      </header>

      <div className="main-grid">
        <ControlsPanel
          inputVal={inputVal}
          setInputVal={setInputVal}
          handleRoll={handleRoll}
          restFlat={restFlat}
          setRestFlat={setRestFlat}
          rotX={rotX}
          setRotX={setRotX}
          rotY={rotY}
          setRotY={setRotY}
        />
        
        <OutputPanel
          diceRefs={diceRefs}
          diceObjects={diceObjects}
          inputVal={inputVal}
          dicefieldRef={dicefieldRef}
          rolling={rolling}
          results={results}
          total={total}
        />
      </div>

      <footer className="app-footer">
        {"Created by "}
        <a href="https://github.com/KaiserOfTheNight" target="_blank" rel="noreferrer">
          Abderrazzak Elouazghi · KaiserOfTheNight
        </a>
        {" · "}React port of DieCube
      </footer>
    </div>
  );
}