import { useState,useEffect } from 'react';
import './App.css';

function App() {
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Academic');
  const [message, setMessage] = useState('');
  const [complaints, setComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectCategory,setSelectdCategory] = useState('All');


useEffect(() => {
  fetch('http://127.0.0.1:8000/api/complaints/list/')
    .then(response => {
      if (!response.ok) {
        throw new Error('Backend response error');
      }
      return response.json();
    })
    .then(data => {
      console.log('Complaints data:', data);
      setComplaints(data);
    })
    .catch(error => console.error('Fetch error:', error));
}, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('Submitting complaint...');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/complaints/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_name: studentName,
          roll_number: rollNumber,
          complaint_title: title,
          complaint_description: description,
          complaint_category: category
        })
      });

      if (response.ok) {
        setMessage('Complaint submitted successfully!');
        setStudentName('');
        setRollNumber('');
        setTitle('');
        setDescription('');
      } else {
        setMessage('Submission failed. Please check the entered details.');
        const updatedResponse = await fetch(
  'http://127.0.0.1:8000/api/complaints/list/'
);

const updatedData = await updatedResponse.json();
setComplaints(updatedData);
      }
    } catch {
      setMessage('Backend connection failed.');
    }
  }
    const filteredComplaints = complaints.filter((complaint) =>

  String(complaint.roll_number).toLowerCase().includes(searchTerm.toLowerCase()) ||
  String(complaint.complaint_title).toLowerCase().includes(searchTerm.toLowerCase())
  );
    const totalComplaints = complaints.length;

    const pendingComplaints = complaints.filter(
      (complaints) => complaints.status.toLowerCase() ===
    "pending"
    ).length;

    const resolvedComplaints = complaints.filter(
      (complaint) => complaint.status.toLowerCase() ===
      "resolved"
    ).length;

  return (
    <>
  
    <div className="home-page">
      <h1>College Grievance Management System</h1>
     
<input
  className="search-bar"
  type="text"
  placeholder="Search by Roll Number or Complaint Title"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
      <div style = {{ display: "flex", gap: "20px", margin: "20px 0"}}></div>

        <div className = "dashboard-cards">
          <div className = "dashboard-card total-card">
            <h3>Total Complaints</h3>
            <h2>{totalComplaints}</h2>
          </div>
          
          <div className= "dashboard-card pending-card">
            <h3>Pending Complaints</h3>
            <h2>{pendingComplaints}</h2>
          </div>

          <div className = "dashboard-card resolved-card">
            <h3>Resolved Complaints</h3>
            <h2>{resolvedComplaints}</h2>
          </div>
        </div>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Student Name"
          value={studentName}
          onChange={e => setStudentName(e.target.value)}
          required
        />

        <input
          placeholder="Enter Roll Number"
          value={rollNumber}
          onChange={e => setRollNumber(e.target.value)}
          required
        />

        <input
          placeholder="Enter Complaint Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Describe your complaint"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>Academic</option>
          <option>Hostel</option>
          <option>Library</option>
          <option>Infrastructure</option>
        </select>

        <button type="submit">Submit Complaint</button>
      </form>
       <h2>Submitted Complaints</h2>
      {filteredComplaints.length === 0 ?(
      <p>NO compalints found</p>  
) : (
   
  filteredComplaints.map((complaint) => (
    <div key={complaint.id} className="complaint-card">
      <h3>{complaint.complaint_title}</h3>
      <p><strong>Student:</strong> {complaint.student_name}</p>
      <p><strong>Roll Number:</strong> {complaint.roll_number}</p>
      <p><strong>Category:</strong> {complaint.complaint_category}</p>
      <p><strong>Description:</strong> {complaint.complaint_description}</p>
      <p>
        <strong>Status:</strong>{''}
        <span 
        style ={{
          backgroundColor:complaint.status.toLowerCase() === 'pending'? '#fef3c7' :'#dcfce7',
          color: complaint.status.toLowerCase() === 'pending' ? '#92400e' :'#166534',
          padding: '6px 12px',
          borderRadius:'20px',
          display:'inline-block',
          fontWeight:'bold'
        }}
        >
          {complaint .status}
        </span>
      </p>
    </div>
  ))
)}
    

      <p>{message}</p>
    </div>
  </>
  );
}
export default App;
