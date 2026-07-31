const request = require("supertest");
const fs = require("fs");
const path = require("path");
const app = require("../src/app");

const dataFile = path.join(__dirname, "../data/expense.json");

const resetDataFile = () => {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 4), "utf8");
};

beforeEach(() => {
    resetDataFile();
});

afterEach(() => {
    resetDataFile();
});

describe("Smart Expense Tracker API", () => {
    test("POST /expenses adds an expense and saves it to local JSON", async () => {
        const payload = {
            name: "Mango",
            quantity: 1,
            measure: "Piece", // Piece or Kg or Litre any mesaurable type
            amount: 80,
            category: "Food Item",
            date: "2026-07-31",
        };

        const response = await request(app)
            .post("/expenses")
            .send(payload)
            .expect(201);

        expect(response.body.success).toBe(true);
        expect(response.body.data).toMatchObject({
            name: payload.name,
            quantity: payload.quantity,
            measure: payload.measure,
            amount: payload.amount,
            category: payload.category,
            date: payload.date,
        });

        const expenses = JSON.parse(fs.readFileSync(dataFile, "utf8"));
        expect(expenses).toHaveLength(1);
    });

    test("GET /expenses returns all expenses", async () => {
        await request(app)
            .post("/expenses")
            .send({
                name: "Taxi",
                quantity: 1,
                measure: "Piece",
                amount: 50,
                category: "General Item",
                date: "2026-07-31",
            })
            .expect(201);

        const response = await request(app).get("/expenses").expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveLength(1);
    });

    test("GET /expenses/total returns total expense amount", async () => {
        await request(app)
            .post("/expenses")
            .send({
                name: "Dinner",
                quantity: 1,
                measure: "Piece",
                amount: 100,
                category: "Food Item",
                date: "2026-07-31",
            })
            .expect(201);

        const response = await request(app).get("/expenses/total").expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data.total).toBe(100);
    });

    test("GET /expenses/search returns matching records regardless of keyword casing", async () => {
        await request(app)
            .post("/expenses")
            .send({
                name: "Grocery Shopping Details",
                quantity: 6,
                measure: "Litre",
                amount: 180,
                category: "General Item",
                date: "2026-07-31",
            })
            .expect(201);

        const response = await request(app)
            .get("/expenses/search?keyword=GROCERY")
            .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0].name).toBe("Grocery Shopping Details");
    });
});