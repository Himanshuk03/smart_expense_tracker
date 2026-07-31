## I have done this project idea from given condition

The project is a small REST API for managing personal expenses. It uses Express and stores data in a local JSON file.

## Main folders

- `src/` here it contains the main application code
- `data/` it contains the JSON file used for storage
- `tests/` it contains the test files
- `node_modules` also this file present

## Main files starts from app.js then server.js 

- `src/app.js` starts the Express app
- `src/server.js` runs the server
- `src/routes/expenseRoutes.js` defines API routes
- `src/controllers/expenseController.js` handles the API request logic
- `src/services/expenseService.js` contains business logic
- `src/utils/fileHandler.js` reads and writes the JSON file
- `src/swagger.js` sets up Swagger documentation

## Simple commands

```bash
npm install
npm start
npm run dev
npm test
```

## .env support security purpose, since no database is used , not required.

This project can use a `.env` file for simple configuration.

Example:

```env
PORT=3000
EXPENSE_DATA_FILE=./data/expense.json
```

## Notes

- No database is used.
- The project is simple type.
