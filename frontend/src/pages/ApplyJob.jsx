import React, { useState } from "react";
import axios from "axios";

function ApplyJob() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    job: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Sending:", form); // debug

    axios.post("http://localhost:5000/apply", form)
      .then(res => {
        console.log(res.data);
        setSubmitted(true);
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Apply for Job</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br /><br />
        <input name="email" placeholder="Email" onChange={handleChange} required /><br /><br />

        <select name="job" onChange={handleChange} required>
          <option value="">Select Job</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Data Analyst</option>
        </select><br /><br />

        <button type="submit">Apply</button>
      </form>

      {submitted && <h3 style={{ color: "green" }}>Application Submitted ✅</h3>}
    </div>
  );
}

export default ApplyJob;