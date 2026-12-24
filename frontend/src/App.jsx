
import { useState, useEffect } from "react";
import "./index.css";

const API = "https://campuscare-backend-k24s.onrender.com/api";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    category: "Classroom",
    location: "",
    description: ""
  });

  const loadData = async () => {
    try {
      const res = await fetch(`${API}/complaints`);
      const data = await res.json();
      setComplaints(data);
    } catch (err) {
      alert("Backend connection failed");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitComplaint = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API}/complaints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert("Complaint submitted successfully!");
      setForm({
        studentName: "",
        rollNumber: "",
        email: "",
        category: "Classroom",
        location: "",
        description: ""
      });
      loadData();
      setPage("Complaints");
    } else {
      alert("Submission failed");
    }
  };

  const updateStatus = async (id, newStatus) => {
    const res = await fetch(`${API}/complaints/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });

    if (res.ok) {
      loadData();
      setSelected(null);
    } else {
      alert("Update failed");
    }
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    const res = await fetch(`${API}/complaints/${id}`, {
      method: "DELETE"
    });

    if (res.ok) {
      loadData();
      setSelected(null);
    } else {
      alert("Delete failed");
    }
  };

  const filtered = complaints.filter(c =>
    c.rollNumber.toLowerCase().includes(search.toLowerCase()) &&
    (!category || c.category === category) &&
    (!status || c.status === status)
  );

  const stats = [
    ["Total", complaints.length],
    ["Pending", complaints.filter(c => c.status === "Pending").length],
    ["In Progress", complaints.filter(c => c.status === "In Progress").length],
    ["Resolved", complaints.filter(c => c.status === "Resolved").length]
  ];

  const inputStyle = {
    width: "100%", padding: "12px", margin: "8px 0",
    border: "1px solid #ccc", borderRadius: "6px",
    boxSizing: "border-box"
  };

  return (
    <div style={{fontFamily:"Arial", background:"#f3f6fb",
      minHeight:"100vh", color:"#172554"}}>

      <header style={{background:"#173b70",color:"white",
        padding:"20px",fontSize:"23px"}}>
        CampusCare
        <small style={{float:"right",fontSize:"13px"}}>
          Complaint Management System
        </small>
      </header>

      <nav style={{padding:"15px",background:"white",
        display:"flex",gap:"10px",flexWrap:"wrap"}}>
        {["Dashboard","Submit Complaint","Complaints"].map(p =>
          <button key={p} onClick={() => {
            setPage(p);
            setSelected(null);
          }}>{p}</button>
        )}
      </nav>

      <main style={{padding:"25px",maxWidth:"1100px",margin:"auto"}}>

        <h2>{page}</h2>

        {page === "Dashboard" && (
          <>
            <div style={{display:"grid",
              gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",
              gap:"15px"}}>
              {stats.map(([name,value]) =>
                <div key={name} style={{background:"white",
                  padding:"25px",borderRadius:"10px"}}>
                  <h3>{name}</h3>
                  <h1>{value}</h1>
                </div>
              )}
            </div>
            <button onClick={loadData}>Refresh Dashboard</button>
          </>
        )}

        {page === "Submit Complaint" && (
          <form onSubmit={submitComplaint}
            style={{background:"white",padding:"25px",
            borderRadius:"10px",maxWidth:"600px"}}>

            <h3>Student Complaint Form</h3>

            <input style={inputStyle} placeholder="Student Name"
              required value={form.studentName}
              onChange={e=>setForm({...form,studentName:e.target.value})}/>

            <input style={inputStyle} placeholder="Roll Number"
              required value={form.rollNumber}
              onChange={e=>setForm({...form,rollNumber:e.target.value})}/>

            <input style={inputStyle} type="email" placeholder="Email"
              required value={form.email}
              onChange={e=>setForm({...form,email:e.target.value})}/>

            <select style={inputStyle} value={form.category}
              onChange={e=>setForm({...form,category:e.target.value})}>
              {["Classroom","Laboratory","Library","Washroom",
                "Electricity","Internet","Other"].map(x=>
                <option key={x}>{x}</option>)}
            </select>

            <input style={inputStyle} placeholder="Location"
              required value={form.location}
              onChange={e=>setForm({...form,location:e.target.value})}/>

            <textarea style={inputStyle} placeholder="Description"
              required value={form.description}
              onChange={e=>setForm({...form,description:e.target.value})}/>

            <button type="submit">Submit Complaint</button>
          </form>
        )}

        {page === "Complaints" && (
          <>
            <input style={inputStyle} placeholder="Search by Roll Number"
              value={search} onChange={e=>setSearch(e.target.value)}/>

            <select style={inputStyle} value={category}
              onChange={e=>setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {["Classroom","Laboratory","Library","Washroom",
                "Electricity","Internet","Other"].map(x=>
                <option key={x}>{x}</option>)}
            </select>

            <select style={inputStyle} value={status}
              onChange={e=>setStatus(e.target.value)}>
              <option value="">All Status</option>
              {["Pending","In Progress","Resolved"].map(x=>
                <option key={x}>{x}</option>)}
            </select>

            {selected ? (
              <div style={{background:"white",padding:"20px",
                borderRadius:"10px"}}>
                <button onClick={()=>setSelected(null)}>Back</button>
                <h3>Complaint Details</h3>
                {Object.entries(selected).map(([key,value])=>
                  <p key={key}><b>{key}:</b> {String(value)}</p>
                )}
                <select style={inputStyle}
                  value={selected.status}
                  onChange={e=>updateStatus(selected._id,e.target.value)}>
                  {["Pending","In Progress","Resolved"].map(x=>
                    <option key={x}>{x}</option>)}
                </select>
                <button onClick={()=>deleteComplaint(selected._id)}>
                  Delete Complaint
                </button>
              </div>
            ) : (
              filtered.map(c=>
                <div key={c._id} style={{background:"white",
                  padding:"18px",margin:"12px 0",borderRadius:"10px"}}>
                  <h3>{c.studentName} - {c.category}</h3>
                  <p>Roll No: {c.rollNumber}</p>
                  <p>Location: {c.location}</p>
                  <p>Status: <b>{c.status}</b></p>
                  <button onClick={()=>setSelected(c)}>
                    View Details / Update
                  </button>
                  <button onClick={()=>deleteComplaint(c._id)}>
                    Delete
                  </button>
                </div>
              )
            )}
          </>
        )}

      </main>

      <footer style={{textAlign:"center",padding:"20px",
        background:"#173b70",color:"white"}}>
        CampusCare | Name: AARYAN VASHISHTA | Roll No: 2500320100012
      </footer>
    </div>
  );
}

export default App;
