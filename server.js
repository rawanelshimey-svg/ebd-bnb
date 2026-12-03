import express from "express";
import { connectDB } from "./db.js";
import dns from "node:dns";

import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete
} from "./controllers/listingController.js";
dns.setServers(["8.8.8.8"]);

const app = express();

// ========== MIDDLEWARE ==========

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());


// MODEL - Moved to models/Listing.js

// CONTROLLERS - Moved to controllers/listingController.js

// ========== ROUTES ==========
app.get("/", (req, res) => { res.send("Welcome to ebd bn'b");
});

app.get("/api/listings", handleGetAll);

app.get("/api/listings/:id", handleGetOne);

app.post("/api/listings", handleCreate);

app.put("/api/listings/:id", handleUpdate);

app.delete("/api/listings/:id", handleDelete);

// Start server
await connectDB();
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});