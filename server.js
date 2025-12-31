const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

function workingHoursOnly(req, res, next) {
  const now = new Date();

  const day = now.getDay(); 
  const hour = now.getHours(); 

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17; 

  if (isWeekday && isWorkingHour) return next();

  return res
    .status(403)
    .sendFile(path.join(__dirname, "views", "closed.html"));
}

app.use(workingHoursOnly);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
