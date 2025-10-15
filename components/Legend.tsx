import { ColorDot } from './ColorDot';

export function Legend() {
  return (
    <div className="legend">
      <div className="legend-item badge"><ColorDot color="#34d399" /> High energy</div>
      <div className="legend-item badge"><ColorDot color="#5b9cff" /> Medium energy</div>
      <div className="legend-item badge"><ColorDot color="#ef4444" /> Low energy</div>
      <div className="legend-item badge"><ColorDot color="#eab308" /> Deep focus</div>
      <div className="legend-item badge"><ColorDot color="#a78bfa" /> Recovery</div>
    </div>
  );
}
