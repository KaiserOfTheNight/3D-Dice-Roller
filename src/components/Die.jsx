import DieFace from './DieFace';

/* ─────────────────────────────────────────
   Single Die Component
───────────────────────────────────────── */
export default function Die({ diceRef, onClick }) {
  return (
    <div
      className="diecube"
      ref={diceRef}
      onClick={onClick}
      title="Click to roll"
    >
      {['back', 'right', 'left', 'top', 'bottom', 'front'].map((face) => (
        <DieFace key={face} face={face} />
      ))}
    </div>
  );
}