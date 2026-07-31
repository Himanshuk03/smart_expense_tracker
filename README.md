# Smart Expense Tracker API

I used Node.js + Express project for managing personal expenses using a local JSON file.

## What this project does

The API can:

- add a new expense
- view all expenses
- filter expenses by category
- calculate total expense
- delete an expense
- search expenses by keyword category,name,amount wise
- show summary all amount used/expenditure
- show Swagger API docs
- in measure field you can use Kg or Litre or Quantity like keyword

## Project folder structure

- `src/` — source code
- `data/` — local JSON file used to store expenses
- `tests/` — test files
- `README.md` — project instructions
- `AI_NOTES.md` —  this AI_NOTES.MD or AGENTS.md could also use- for AI  for instructions/notes
- `.env` — for database connection credentials hiding purpose using it, but here not required as no db here.

## Commands used to set up the project

```bash
mkdir smart-expense-tracker-api
cd smart-expense-tracker-api
npm init -y
npm install express uuid swagger-ui-express swagger-jsdoc
npm install --save-dev nodemon jest supertest
```

## Install dependencies

If you have cloned this project and want to install everything again, run:

```bash
npm install
```

## Start the server

To start the API:

```bash
npm start
```

To run it in development mode:

```bash
npm run dev
```

## Run tests

```bash
npm test
```

## .env setup

This project also supports a simple `.env` file for configuration.

Example:

```env
PORT=3000
EXPENSE_DATA_FILE=./data/expense.json
```

## Swagger documentation

After starting the server, visit:

```text
http://localhost:3000/ , make sure you use this also as extyension 'api-docs' after '3000/'
 like ' ..... 3000/api-docs'
```

## Example request body for POST /expenses

```json
{
  "name": "Orange Maaltaa",
  "quantity": 6,
  "measure": "Kg", // It could be Litre or Kg any mesaurable quantity.
  "amount": 180,
  "category": "Food Item",
  "date": "2026-07-31"
}
{
        "id": "c734330c-fd87-41e5-b542-de51f663b08d", // this with id auto generated.
        "name": "Pen",
        "quantity": 5,
        "measure": "quantity",
        "amount": 150,
        "category": "General Item",
        "date": "2026-07-31"
}

```

## Search example

```text
http://localhost:3000/expenses/search?keyword=Grocery
```

## Notes

- No database is used.
- Data is stored in a local JSON file.
- This project is simple and beginner-friendly, so it is easy to understand and learn from.