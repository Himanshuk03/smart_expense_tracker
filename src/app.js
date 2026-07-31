const express = require("express");

const expenseRoutes = require("./routes/expenseRoutes");
const swaggerSpec = require("./swagger");

const swaggerUi = require("swagger-ui-express");

const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Parse JSON Body
app.use(express.json());


app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Smart Expense Tracker API Running"
    });
});

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Expense Routes
app.use("/expenses", expenseRoutes);

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;