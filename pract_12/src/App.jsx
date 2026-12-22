import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { tokenKey } from "./api";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Movie from "./pages/Movie/Movie";
import NotFound from "./pages/NotFound/NotFound";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey));
  const [expired, setExpired] = useState(false);

  function login(value) {
    localStorage.setItem(tokenKey, value);
    setExpired(false);
    setToken(value);
  }

  function logout() {
    localStorage.removeItem(tokenKey);
    setToken(null);
  }

  function expire() {
    setExpired(true);
    logout();
  }

  if (!token) {
    return (
      <>
        <Header />
        <Routes>
          <Route
            path="/login"
            element={<Login onLogin={login} expired={expired} />}
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header onLogout={logout} />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={<Dashboard token={token} onExpired={expire} />}
        />
        <Route
          path="/movie/:movieId"
          element={<Movie token={token} onExpired={expire} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer loggedIn />
    </>
  );
}
