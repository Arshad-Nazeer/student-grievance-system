
// import { useEffect, useState } from "react";
// import API from "../api";
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const [grievances, setGrievances] = useState([]);
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     category: "Academic"
//   });
//   const [search, setSearch] = useState("");
//   const [editId, setEditId] = useState(null);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) navigate("/");
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     const res = await API.get("/grievances");
//     setGrievances(res.data);
//   };

//   const submit = async () => {
//     if (editId) {
//       await API.put(`/grievances/${editId}`, form);
//       setEditId(null);
//     } else {
//       await API.post("/grievances", form);
//     }

//     setForm({ title: "", description: "", category: "Academic" });
//     fetchData();
//   };

//   const deleteGrievance = async (id) => {
//     await API.delete(`/grievances/${id}`);
//     fetchData();
//   };

//   const searchGrievance = async () => {
//     const res = await API.get(`/grievances/search?title=${search}`);
//     setGrievances(res.data);
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (
//     <div style={{ width: "600px", margin: "20px auto" }}>
//       <h2>Your Dashboard</h2>

//       <button onClick={logout}>Logout</button>

//       <h3>{editId ? "Update Grievance" : "Submit Grievance"}</h3>

//       <input
//         placeholder="Title"
//         value={form.title}
//         onChange={e => setForm({ ...form, title: e.target.value })}
//       />

//       <input
//         placeholder="Description"
//         value={form.description}
//         onChange={e => setForm({ ...form, description: e.target.value })}
//       />

//       <select
//         value={form.category}
//         onChange={e => setForm({ ...form, category: e.target.value })}
//       >
//         <option>Academic</option>
//         <option>Hostel</option>
//         <option>Transport</option>
//         <option>Other</option>
//       </select>

//       <button onClick={submit}>
//         {editId ? "Update" : "Submit"}
//       </button>

//       <h3>Search</h3>
//       <input
//         placeholder="Search title"
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//       />
//       <button onClick={searchGrievance}>Search</button>
//       <button onClick={fetchData}>Reset</button>

//       <h3>Your Grievances</h3>

//       {grievances.map(g => (
//         <div key={g._id} style={{
//           background: "#fff",
//           margin: "10px 0",
//           padding: "10px",
//           borderRadius: "5px"
//         }}>
//           <p><b>{g.title}</b></p>
//           <p>{g.description}</p>
//           <p>{g.category} | {g.status}</p>

//           <button onClick={() => {
//             setForm({
//               title: g.title,
//               description: g.description,
//               category: g.category
//             });
//             setEditId(g._id);
//           }}>
//             Edit
//           </button>

//           <button onClick={() => deleteGrievance(g._id)}>
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [grievances, setGrievances] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Academic",
    date: "",
    status: "Pending"
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/");
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/grievances");
    setGrievances(res.data);
  };

  // SUBMIT OR UPDATE
  const submit = async () => {
    if (editId) {
      await API.put(`/grievances/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/grievances", form);
    }

    setForm({
      title: "",
      description: "",
      category: "Academic",
      date: "",
      status: "Pending"
    });

    fetchData();
  };

  const deleteG = async (id) => {
    await API.delete(`/grievances/${id}`);
    fetchData();
  };

  const searchG = async () => {
    const res = await API.get(`/grievances/search?title=${search}`);
    setGrievances(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ width: "650px", margin: "20px auto" }}>
      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      {/* FORM */}
      <h3>{editId ? "Update Grievance" : "Submit Grievance"}</h3>

      <input
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <select
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
      >
        <option>Academic</option>
        <option>Hostel</option>
        <option>Transport</option>
        <option>Other</option>
      </select>

      {/* DATE FIELD */}
      <input
        type="date"
        value={form.date}
        onChange={e => setForm({ ...form, date: e.target.value })}
      />

      {/* STATUS FIELD */}
      <select
        value={form.status}
        onChange={e => setForm({ ...form, status: e.target.value })}
      >
        <option>Pending</option>
        <option>Resolved</option>
      </select>

      <button onClick={submit}>
        {editId ? "Update" : "Submit"}
      </button>

      {/* SEARCH */}
      <h3>Search</h3>
      <input
        placeholder="Search title"
        onChange={e => setSearch(e.target.value)}
      />
      <button onClick={searchG}>Search</button>
      <button onClick={fetchData}>Reset</button>

      {/* LIST */}
      <h3>Your Grievances</h3>

      {grievances.length === 0 && <p>No grievances yet</p>}

      {grievances.map(g => (
        <div key={g._id} style={{
          background: "linear-gradient(135deg, #5a0f0f, #8b0000, #2c0000)",
        color: "#f5e6c8",
        padding: "12px",
        margin: "12px 0",
        borderRadius: "10px",
        border: "2px solid #d4af37", // 🔥 golden border
        boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
        transition: "0.3s"
        }}>
          <p><b>{g.title}</b></p>
          <p>{g.description}</p>

          <p>
            {g.category} | {g.status}
          </p>

          {/* DATE DISPLAY */}
          <p>
            Date: {new Date(g.date).toLocaleDateString()}
          </p>

          <button onClick={() => deleteG(g._id)}>Delete</button>

          <button onClick={() => {
            setForm({
              title: g.title,
              description: g.description,
              category: g.category,
              date: g.date?.substring(0, 10) || "",
              status: g.status
            });
            setEditId(g._id);
          }}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}