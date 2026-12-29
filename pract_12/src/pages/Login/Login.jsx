import "./Login.css";
import { useState } from "react";
import { request } from "../../api";

export default function Login({ onLogin, expired }) {
  const [error, setError] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const token = event.currentTarget.elements.token.value.trim();
    if (!token) {
      setError("Please enter your TMDB API Read Access Token.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await request("/authentication", token);
      onLogin(token);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="login">
      <form className="panel" onSubmit={submit}>
        <div className="login-heading">
          <span className="icon" aria-hidden="true">
            ⚿
          </span>
          <div>
            <h1>Connect to TMDB</h1>
            <p>Authenticate with your Bearer Read Access Token</p>
          </div>
        </div>
        {(error || expired) && (
          <p role="alert">
            {error || "Your session has expired. Please sign in again."}
          </p>
        )}
        <label htmlFor="token">API Read Access Token (Bearer JWT)</label>
        <div className="token-field">
          <input
            id="token"
            name="token"
            type={showToken ? "text" : "password"}
            placeholder="eyJhbGciOiJIUzI1NiJ9..."
            autoComplete="off"
          />
          <button
            type="button"
            aria-label={showToken ? "Hide token" : "Show token"}
            aria-pressed={showToken}
            onClick={() => setShowToken(!showToken)}
          >
            ◎
          </button>
        </div>
        <button disabled={busy}>
          {busy ? "Connecting…" : "Open Dashboard"}
        </button>
      </form>
    </main>
  );
}
