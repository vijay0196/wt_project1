import React, { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    job: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/jobs")
      .then(res => setJobs(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5000/apply", form)
      .then(() => setSubmitted(true));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Jobs</h2>

      <ul>
        {jobs.map(job => (
          <li key={job._id}>{job.title}</li>
        ))}
      </ul>

      <hr />

      <h3>Apply for Job</h3>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br /><br />
        <input name="email" placeholder="Email" onChange={handleChange} required /><br /><br />

        <select name="job" onChange={handleChange} required>
          <option value="">Select Job</option>
          {jobs.map(job => (
            <option key={job._id} value={job.title}>
              {job.title}
            </option>
          ))}
        </select><br /><br />

        <button type="submit">Apply</button>
      </form>

      {submitted && <h3 style={{ color: "green" }}>Application Submitted ✅</h3>}
    </div>
  );
}

export default Jobs;