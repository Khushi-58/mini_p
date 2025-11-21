const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { exec } = require("child_process");

const app = express();
app.use(cors());
app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

// Simple route to test server
app.get("/", (req, res) => {
  res.send("Backend Running ✔");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});


const groupUploadRoutes = require("./routes/groupUpload");
app.use("/upload-group-photo", groupUploadRoutes);

const studentListRoutes = require("./routes/studentList");
app.use("/students", studentListRoutes);

const attendanceRoutes = require("./routes/attendance");
app.use("/attendance", attendanceRoutes);

