import { useState } from "react";
import api from "../api";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("seeker");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const url = isLogin ? "/auth/login" : "/auth/register";

      const data = isLogin
        ? { email, password }
        : { email, password, role };

      const response = await api.post(url, data);

      if (response.data.token) {
  localStorage.setItem("token", response.data.token);
}


if (response.data.role) {
  localStorage.setItem("role", response.data.role);
} else {
  localStorage.setItem("role", role);
}

      alert("Успешно!");
      window.location.href = "/";
    } catch (error) {
      console.log(error);
      console.log(error.response);

      alert(
        "Ошибка: " +
          (error.response?.data?.message ||
            error.response?.data?.error ||
            error.message)
      );
    }
  }

  return (
    <div className="auth-box">
      <h1>{isLogin ? "Вход" : "Регистрация"}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          onChange={(e) => setPassword(e.target.value)}
        />

        {
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="seeker">Соискатель</option>
            <option value="employer">Работодатель</option>
          </select>
        }

        <button type="submit">
          {isLogin ? "Войти" : "Зарегистрироваться"}
        </button>
      </form>

      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Перейти к регистрации" : "Перейти ко входу"}
      </button>
    </div>
  );
}

export default Auth;