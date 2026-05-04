import { useEffect, useState } from "react";
import api from "../api";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  async function loadJobs() {
    const response = await api.get("/jobs", {
      params: { search: search },
    });

    setJobs(response.data);
  }

  useEffect(() => {
    loadJobs();
  }, []);

  async function applyJob(id) {
    await api.post(`/jobs/${id}/apply`);
    alert("Отклик отправлен");
  }

  return (
    <div className="container">
      <h1>Лента вакансий</h1>

      <div className="search-box">
        <input
          placeholder="Поиск вакансий..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={loadJobs}>Найти</button>
      </div>

      {jobs.length === 0 && <p>По вашему запросу ничего не найдено.</p>}

      {jobs.map((job) => (
        <div className="card" key={job.id}>
          <h2>{job.title}</h2>
          <p><b>Зарплата:</b> {job.salary}</p>
          <p>{job.description}</p>

          {localStorage.getItem("role") === "seeker" && (
            <button onClick={() => applyJob(job.id)}>Откликнуться</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Jobs;