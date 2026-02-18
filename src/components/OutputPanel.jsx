import Die from './Die';

export default function OutputPanel({ 
  diceRefs, 
  diceObjects, 
  inputVal, 
  dicefieldRef, 
  rolling, 
  results, 
  total 
}) {
  return (
    <div className="output-panel">
      <div id="dicefield" ref={dicefieldRef}>
        {diceRefs.map((ref, i) => (
          <Die
            key={i}
            diceRef={ref}
            onClick={() => {
              if (diceObjects.current[i]) {
                diceObjects.current[i].roll(Number(inputVal));
              }
            }}
          />
        ))}
      </div>

      <div className="result-area">
        {rolling && <div className="rolling-text">Rolling…</div>}

        {!rolling && results.length > 0 && (
          <>
            <div className="result-dice">
              {results.map((r, i) => (
                <div className="result-pip" key={i}>
                  {r}
                </div>
              ))}
            </div>
            <div className="result-total">
              <span>total</span>{total}
            </div>
          </>
        )}
      </div>

      <div className="click-hint">Click the dice to roll them individually</div>
    </div>
  );
}