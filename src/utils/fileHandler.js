const fs = require("fs");
const path = require("path");

const defaultFilePath = path.join(__dirname, "../../data/expense.json");
const filePath = path.resolve(process.cwd(), process.env.EXPENSE_DATA_FILE || defaultFilePath);

const readExpenses = () => {
    try {
        const data = fs.readFileSync(filePath, "utf8");

        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeExpenses = (expenses) => {
    fs.writeFileSync(
        filePath,
        JSON.stringify(expenses, null, 4),
        "utf8"
    );
};

module.exports = {
    readExpenses,
    writeExpenses
};