//create an express application instance
import express from "express";
import facilitiesRoutes from "./routes/facilitiesRoutes";

const app = express();

/**
 * Adds middlewares to the express application instance
 */
// add middleware for JSON body parsing
app.use(express.json());

/**
 * Adds routes to the express application instance
 */
app.use("/facilities", facilitiesRoutes);

// GET /health route for sanity check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

export default app;
