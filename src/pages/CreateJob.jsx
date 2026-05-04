import { useState } from "react";
import api from "../api";

function CreateJob() {
  const [form, setForm] = useState({
    title: "",
    salary: "",
    description: "",
  });

  function changeField(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function createJob(e) {
    e.preventDefault();

    try {
      await api.post("/jobs", form);
      alert("Вакансия создана!");
      window.location.href = "/";
    } catch (error) {
      alert("Ошибка при создании вакансии");
      console.log(error);
    }
  }

  return (
    <div className="container">
      <h1>Создать вакансию</h1>

      <form onSubmit={createJob} className="profile-form">
        <input
          name="title"
          placeholder="Название вакансии"
          onChange={changeField}
        />

        <input
          name="salary"
          placeholder="Зарплата"
          onChange={changeField}
        />

        <textarea
          name="description"
          placeholder="Описание вакансии"
          onChange={changeField}
        />

        <button type="submit">Создать</button>
      </form>
    </div>
  );
}

export default CreateJob;