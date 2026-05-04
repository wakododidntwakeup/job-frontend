import CreateJob from "./pages/CreateJob";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.trim();

  function logout() {
    localStorage.clear();
    window.location.href = "/auth";
  }

  return (
    <BrowserRouter>
      {token && (
        <header className="navbar">
          <Link to="/">Job Platform</Link>
          <Link to="/">Лента вакансий</Link>

          <span style={{ color: "white" }}>Роль: {role}</span>

          {role === "seeker" && <Link to="/profile">Мое резюме</Link>}
          {role === "employer" && <Link to="/create-job">Создать вакансию</Link>}

          <button onClick={logout}>Выход</button>
        </header>
      )}

      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={token ? <Jobs /> : <Navigate to="/auth" />} />
        <Route path="/profile" element={token ? <Profile /> : <Navigate to="/auth" />} />
        <Route path="/create-job" element={token ? <CreateJob /> : <Navigate to="/auth" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;