import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db/index.js";
import projectRoutes from "./routes/projects.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/projects", projectRoutes);

app.get("/", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.send(`PostgreSQL connected: ${result.rows[0].now}`);
});

app.listen(process.env.PORT, () => {
  console.log(`✅ Server running on port ${process.env.PORT}`);
});
