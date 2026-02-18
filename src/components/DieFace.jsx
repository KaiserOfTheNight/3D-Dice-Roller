import { FACE_DOTS } from '../utils/constants';

/* ─────────────────────────────────────────
   Single Die Face
───────────────────────────────────────── */
export default function DieFace({ face }) {
  return (
    <div className={`dieface dieface--${face}`}>
      {FACE_DOTS[face].map((d) => (
        <div key={d} className={`dot dot--${d}`} />
      ))}
    </div>
  );
}