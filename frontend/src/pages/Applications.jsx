import React, { useEffect, useState } from "react";
import axios from "axios";

function Applications() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/applications")
      .then(res => setData(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Applied Candidates</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Job</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.job}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;