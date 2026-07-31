const { randomUUID } = require("crypto");
const { readExpenses, writeExpenses } = require("../utils/fileHandler");

const normalizeExpense = (expense) => ({
    id: expense.id,
    name: expense.name || expense.title || "",
    quantity: expense.quantity ?? 1,
    measure: expense.measure ?? null,
    amount: Number(expense.amount),
    category: expense.category,
    date: expense.date,
});


const getAllExpenses = (category) => {
    const expenses = readExpenses();

    if (category) {
        return expenses
            .filter(
                (expense) =>
                    (expense.category || "").toLowerCase() === category.toLowerCase()
            )
            .map((expense) => normalizeExpense(expense));
    }

    return expenses.map((expense) => normalizeExpense(expense));
};

const addExpense = (expenseData) => {
    const expenses = readExpenses();

    const newExpense = {
        id: randomUUID(),
        name: expenseData.name,
        quantity: Number(expenseData.quantity ?? 1),
        measure: expenseData.measure ?? null,
        amount: Number(expenseData.amount),
        category: expenseData.category,
        date: expenseData.date,
    };

    expenses.push(newExpense);

    writeExpenses(expenses);

    return normalizeExpense(newExpense);
};


const deleteExpense = (id) => {
    const expenses = readExpenses();

    const index = expenses.findIndex((expense) => expense.id === id);

    if (index === -1) {
        throw new Error("Expense not found");
    }

    const deletedExpense = expenses.splice(index, 1)[0];

    writeExpenses(expenses);

    return normalizeExpense(deletedExpense);
};


const calculateTotal = (category) => {
    let expenses = readExpenses();

    if (category) {
        expenses = expenses.filter(
            (expense) =>
                (expense.category || "").toLowerCase() === category.toLowerCase()
        );
    }

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    return {
        total,
        category: category || "All",
    };
};


const searchExpenses = (keyword) => {
    const expenses = readExpenses();

    if (!keyword) {
        return expenses.map((expense) => normalizeExpense(expense));
    }

    const normalizedKeyword = keyword.toLowerCase().trim();

    return expenses
        .filter((expense) => {
            const normalizedExpense = normalizeExpense(expense);
            const searchableText = Object.values(normalizedExpense)
                .map((value) => String(value ?? ""))
                .join(" ")
                .toLowerCase();

            return searchableText.includes(normalizedKeyword);
        })
        .map((expense) => normalizeExpense(expense));
};


const monthlySummary = () => {
    const expenses = readExpenses();

    const summary = {};

    expenses.forEach((expense) => {
        const month = expense.date.substring(0, 7);

        summary[month] = (summary[month] || 0) + Number(expense.amount);
    });

    return Object.keys(summary).map((month) => ({
        month,
        total: summary[month],
    }));
};

module.exports = {
    getAllExpenses,
    addExpense,
    deleteExpense,
    calculateTotal,
    searchExpenses,
    monthlySummary,
};