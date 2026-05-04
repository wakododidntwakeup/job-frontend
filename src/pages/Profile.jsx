import { useEffect, useState } from "react";
import api from "../api";

function Profile() {
  const [form, setForm] = useState({
    fullName: "",
    skills: "",
    experience: "",
    contacts: "",
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await api.get("/profile");
        if (response.data) {
          setForm(response.data);
        }
      } catch {
        console.log("Профиль пока пустой");
      }
    }

    loadProfile();
  }, []);

  function changeField(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function saveProfile(e) {
    e.preventDefault();

    await api.post("/profile", form);
    alert("Профиль сохранен");
  }

  return (
    <div className="container">
      <h1>Мое резюме</h1>

      <form onSubmit={saveProfile} className="profile-form">
        <input
          name="fullName"
          placeholder="ФИО"
          value={form.fullName}
          onChange={changeField}
        />

        <textarea
          name="skills"
          placeholder="Навыки"
          value={form.skills}
          onChange={changeField}
        />

        <textarea
          name="experience"
          placeholder="Опыт работы"
          value={form.experience}
          onChange={changeField}
        />

        <input
          name="contacts"
          placeholder="Контакты"
          value={form.contacts}
          onChange={changeField}
        />

        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
}

export default Profile;