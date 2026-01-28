import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";



// const members = [
//   { id: "6935ba99e146def03997ef1b", name: "John" },
//   { id: "6935bcb1e146def03997ef1f", name: "James" },
//   { id: "6935be0aa08d005c21e46e77", name: "Ben Grimes" },
// ];

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [users, setUsers] = useState([]);

  const backend = "https://workasana-backend-xlpc.vercel.app";

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${backend}/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTask(data));
  }, [id]);

  useEffect(() => {
  const token = localStorage.getItem("token");

  fetch(`${backend}/users`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(data => setUsers(data));
}, []);

  const markComplete = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${backend}/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: "Completed" }),
      });

      if (!res.ok) {
        toast.error("Failed to update task");
        return;
      }

      const updated = await res.json();
      setTask(updated);

      toast.success("Task marked as completed!");
    } catch (error) {
      toast.error("Error connecting to server");
    }
  };

  if (!task) return <div className="p-4">Loading...</div>;

  const due = task.dueDate ? new Date(task.dueDate) : null;
  const today = new Date();
  const daysRemaining = due
    ? Math.ceil((due - today) / (1000 * 60 * 60 * 24))
    : "-";

const ownerNames =
  Array.isArray(task.owners) && task.owners.length
    ? task.owners
        .map(o => {
          // case 1: populated owner object
          if (typeof o === "object" && o.name) return o.name;

          // case 2: owner id
          const user = users.find(u => u._id === o);
          return user?.name;
        })
        .filter(Boolean)
        .join(", ")
    : "No Owners";


  return (
    <div className="d-flex">
      <div className="col-md-2 bg-light-purple min-vh-100 p-3">
        <h4 className="text-purple mb-4">Workasana</h4>
        <ul className="nav flex-column">
          {[
            { name: "Dashboard", icon: "bi-house" },
            { name: "Projects", icon: "bi-kanban" },
            { name: "Team", icon: "bi-people" },
            { name: "Reports", icon: "bi-bar-chart" },
            { name: "Settings", icon: "bi-gear" },
          ].map(({ name, icon }) => (
            <li key={name} className="nav-item mb-1">
              <NavLink
                to={`/${name.toLowerCase()}`}
                end
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center py-2 px-3 ${
                    isActive ? "text-primary fw-semibold" : "text-dark"
                  }`
                }
              >
                <i className={`bi ${icon} me-2`}></i>
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 flex-grow-1">

        <div className="card  bg-light p-4 mt-3">
          <h2 className="mb-4 fw-bold ">{task.name}</h2>

          <p>
            <strong>Project:</strong> {task.project?.name || "N/A"}
          </p>
          <p>
            <strong>Team:</strong> {task.team || "N/A"}
          </p>

          <p>
            <strong>Owners:</strong>{" "}
            {ownerNames}
          </p>

          <p>
            <strong>Tags:</strong>{" "}
            <span className="badge rounded-pill bg-danger">
              {task.tags?.length ? task.tags.join(", ") : "No tags"}
            </span>
          </p>

          <div className="mb-3">
            <p>
              <strong>Status:</strong>{" "}
              <span className="badge rounded-pill bg-primary">
                {task.status}
              </span>
            </p>

            <p>
              <strong>Time To Complete:</strong>{" "}
              {task.status === "Completed"
                ? "NA"
                : task.timeToComplete + " hrs"}
            </p>
          </div>
          <div className="d-flex justify-content-start">
            <button
              className="btn btn-success px-4 py-2"
              onClick={markComplete}
            >
              {task.status === "Completed"
                ? "Completed"
                : "Mark as Completed"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}