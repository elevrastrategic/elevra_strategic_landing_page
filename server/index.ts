import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Contact } from "./models/Contact";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

// MongoDB Connection
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    heartbeatFrequencyMS: 10000,
  })
    .then((conn) => console.log(`✅ MongoDB Connection Verified: ${conn.connection.host}`))
    .catch(err => console.error("❌ MongoDB Diagnostic Failure:", err.message));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/db-health", (req, res) => {
    const statusIdx = mongoose.connection.readyState;
    const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
    res.json({ status: states[statusIdx], code: statusIdx });
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !phone) return res.status(400).json({ error: "Missing fields" });
    if (!MONGODB_URI) return res.status(503).json({ error: "DB not configured" });

    try {
      const newContact = new Contact({ name, email, phone, message });
      await newContact.save();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Save failed" });
    }
  });

  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await Contact.find().sort({ createdAt: -1 });
      res.json(leads);
    } catch (error) {
      res.status(500).json({ error: "Fetch failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true'
      },
      appType: "spa",
      // Point Vite to the client directory
      root: path.join(process.cwd(), 'client'),
      configFile: path.join(process.cwd(), 'vite.config.ts')
    });
    app.use(vite.middlewares);
  } else {
    // Production serving from client dist
    const distPath = path.join(process.cwd(), 'client/dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
