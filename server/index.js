const express = require("express");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.post("/api/enquiry", (req, res) => {
  const { name, email, phone } = req.body;

  res.json({
    success: true,
    message: "Registration Successful",
  });
});

app.listen(8000, () => {
  console.log("Server running on port 8000");
});