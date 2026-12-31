const express = require("express");
const path = require("path");

const services = [
  { name: "Web Development", summary: "Fast, secure websites and web platforms." },
  { name: "Mobile Apps", summary: "Apps for Android and iOS built around real workflows." },
  { name: "Cloud & DevOps", summary: "Containers, CI/CD pipelines and cloud hosting." },
  { name: "UI/UX Design", summary: "Clear, usable interfaces designed around real users." },
];

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Module 1: service catalogue
app.get("/api/services", (req, res) => res.json(services));

// Module 2: contact form (kept in memory, so it resets when the app restarts)
let messageCount = 0;
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  const filled = [name, email, message].every((v) => typeof v === "string" && v.trim());
  if (!filled || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Enter your name, a valid email and a message." });
  }
  messageCount += 1;
  console.log(`Contact message #${messageCount} received`);
  res.status(201).json({ ok: true, id: messageCount });
});

// Module 3: health and release information
app.get("/health", (req, res) =>
  res.json({
    status: "ok",
    version: process.env.APP_VERSION || "local",
    deployedBy: process.env.DEPLOYED_BY || "manual",
  }),
);

module.exports = app;
