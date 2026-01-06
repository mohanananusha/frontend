import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: localStorage.getItem("token") }
    }).then(res => setTasks(res.data));
  }, []);

  return (
    <ul>
      {tasks.map(t => <li key={t._id}>{t.title}</li>)}
    </ul>
  );
}
