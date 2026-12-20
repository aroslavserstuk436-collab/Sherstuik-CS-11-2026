import "./Header.css";
export default function Header({ onAdd }) {
  return (
    <header className="timer-header">
      <h1>My Timers</h1>
      <button onClick={onAdd}>+ Add Timer</button>
    </header>
  );
}
