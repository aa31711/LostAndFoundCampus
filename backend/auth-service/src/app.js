const express = require("express");
const cors = require("cors");

const db = require("./config/db");


// Import Routes

const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");


const app = express();


// Middleware

app.use(cors({

  origin: "http://localhost:5173"

}));

app.use(express.json());


// Health Check

app.get("/", async (req, res) => {

  try {

    await db.query("SELECT 1");

    res.status(200).json({

      success: true,

      service: "Authentication Service",

      status: "running",

      database: "connected"

    });

  } catch (error) {

    res.status(503).json({

      success: false,

      service: "Authentication Service",

      database: "disconnected"

    });

  }

});


// Authentication Routes

app.use("/api/auth", authRoutes);


// User Routes

app.use("/api/users", userRoutes);


module.exports = app;