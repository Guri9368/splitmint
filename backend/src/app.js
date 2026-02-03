const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/error.middleware");

const app = express();

/**
 * ======================
 * GLOBAL MIDDLEWARES
 * ======================
 */

// Allow frontend (Vite) to talk to backend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse incoming JSON
app.use(express.json());

/**
 * ======================
 * ROUTES
 * ======================
 */
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/groups", require("./routes/group.routes"));
app.use("/api/expenses", require("./routes/expense.routes"));
app.use("/api/balance", require("./routes/balance.routes"));

/**
 * ======================
 * ERROR HANDLER (LAST)
 * ======================
 */
app.use(errorHandler);

module.exports = app;
