const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend Working ");
});

mongoose.connect("mongodb://127.0.0.1:27017/jobDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Job = mongoose.model("Job", {
  title: String
});

const Application = mongoose.model("Application", {
  name: String,
  email: String,
  job: String
});

app.get("/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

app.get("/addjobs", async (req, res) => {

  await Job.deleteMany();

  await Job.insertMany([
    { title: "Frontend Developer" },
    { title: "Backend Developer" },
    { title: "Data Analyst" },
    { title: "UI/UX Designer" },
    { title: "Software Tester" },
    { title: "DevOps Engineer" },
    { title: "Full Stack Developer" },
    { title: "Mobile App Developer" },
    { title: "Cloud Engineer" },
    { title: "Cyber Security Analyst" }
  ]);

  res.send("Jobs Added ");
});

app.post("/apply", async (req, res) => {
  console.log("Received:", req.body);

  await Application.create(req.body);

  res.send("Application Saved ");
});

app.get("/applications", async (req, res) => {
  const data = await Application.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log(" Server running");
  console.log(" http://localhost:5000");
  console.log(" http://localhost:5000/addjobs");
  console.log(" http://localhost:5000/jobs");
});