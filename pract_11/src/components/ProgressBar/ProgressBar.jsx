import "./ProgressBar.css";
export default function ProgressBar({ duration, remaining }) {
  const total = duration * 1000;
  return (
    <progress aria-label="Elapsed time" max={total} value={total - remaining} />
  );
}
