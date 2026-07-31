const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Smart Expense Tracker API",
            version: "1.0.0",
            description:
                "REST API to manage personal expenses using Express and a local JSON file."
        },
        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: [path.join(__dirname, "routes", "*.js").replace(/\\/g, "/")]
};

module.exports = swaggerJsdoc(options);