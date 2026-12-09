const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
require("dotenv").config();

const studentRoutes = require("./routes/student.routes");

const { requestLogger } = require("./middlewares/logger.middleware");
const { error_handler } = require("./middlewares/error_handler.middleware");

const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student API is Running !!!"
    });
});

// Student routes
app.use("/api/students", studentRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error handler - must be last
app.use(error_handler);

// Start server after database connection
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1);
    });

module.exports = app;