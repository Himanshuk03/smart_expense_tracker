const express = require("express");

const router = express.Router();

const expenseController = require("../controllers/expenseController");

// instead od separate @swagger api docs file, i kept here things to represent in swagger

/**
 * @swagger
 * /expenses:
 *   get:
 *     summary: Get all expenses
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", expenseController.getAllExpenses);

/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Add a new expense
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - amount
 *               - category
 *               - date
 *             properties:
 *               name:
 *                 type: string
 *                 description: Enter the expense name or item description.
 *                 example: Grocery Shopping Details
 *               quantity:
 *                 type: number
 *                 description: Enter quantity as a positive number. If unsure, use 1.
 *                 example: 1
 *               measure:
 *                 type: string
 *                 description: Choose the measure type for the item. Supported values include Kg, Litre, Piece, Packet, Bottle, or null.
 *                 nullable: true
 *                 enum: [Kg, Litre, Piece, Packet, Bottle, null]
 *                 example: Kg
 *               amount:
 *                 type: number
 *                 description: Enter the expense amount as a positive number.
 *                 example: 180
 *               category:
 *                 type: string
 *                 description: Select the category for the expense. Allowed values are Food Item or General Item.
 *                 enum: [Food Item, General Item]
 *                 example: Food Item
 *               date:
 *                 type: string
 *                 format: date
 *                 description: Enter the expense date in YYYY-MM-DD format.
 *                 example: 2026-07-31
 *     responses:
 *       201:
 *         description: Expense added
 */
router.post("/", expenseController.addExpense);

/**
 * @swagger
 * /expenses/search:
 *   get:
 *     summary: Search expenses by keyword
 *     parameters:
 *       - in: query
 *         name: keyword
 *         required: false
 *         schema:
 *           type: string
 *         description: Search by expense name, category, quantity, measure, or amount
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/search", expenseController.searchExpenses);

/**
 * @swagger
 * /expenses/total:
 *   get:
 *     summary: Get total expenses
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/total", expenseController.getTotalExpense);

/**
 * @swagger
 * /expenses/monthly-summary:
 *   get:
 *     summary: Monthly summary
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/monthly-summary", expenseController.monthlySummary);

/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense deleted
 */
router.delete("/:id", expenseController.deleteExpense);

module.exports = router;