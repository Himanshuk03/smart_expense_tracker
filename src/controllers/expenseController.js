const expenseService = require("../services/expenseService");

const getAllExpenses = (req, res, next) => {
    try {
        const expenses = expenseService.getAllExpenses(req.query.category);

        res.status(200).json({
            success: true,
            data: expenses,
        });
    } catch (error) {
        next(error);
    }
};


const addExpense = (req, res, next) => {
    try {
        const { name, quantity, measure, amount, category, date } = req.body;

        if (!name || !amount || !category || !date) {
            return res.status(400).json({
                success: false,
                message: "name, amount, category, and date are required",
            });
        }

        if (Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than zero",
            });
        }

        if (quantity !== undefined && Number(quantity) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be greater than zero",
            });
        }

        const expense = expenseService.addExpense({
            name,
            quantity,
            measure,
            amount,
            category,
            date,
        });

        res.status(201).json({
            success: true,
            data: expense,
        });
    } catch (error) {
        next(error);
    }
};


const deleteExpense = (req, res, next) => {
    try {
        const deletedExpense = expenseService.deleteExpense(req.params.id);

        res.status(200).json({
            success: true,
            message: "Expense deleted successfully",
            data: deletedExpense,
        });
    } catch (error) {
        next(error);
    }
};


const getTotalExpense = (req, res, next) => {
    try {
        const result = expenseService.calculateTotal(req.query.category);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};


const searchExpenses = (req, res, next) => {
    try {
        const expenses = expenseService.searchExpenses(req.query.keyword);

        res.status(200).json({
            success: true,
            data: expenses,
        });
    } catch (error) {
        next(error);
    }
};


const monthlySummary = (req, res, next) => {
    try {
        const summary = expenseService.monthlySummary();

        res.status(200).json({
            success: true,
            data: summary,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllExpenses,
    addExpense,
    deleteExpense,
    getTotalExpense,
    searchExpenses,
    monthlySummary,
};