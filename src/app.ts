//create an express application instance
import express from "express";
import { Request, Response } from "express";

const app = express();

/**
 * Adds middlewares to the express application instance
 */
// add middleware for JSON body parsing
app.use(express.json());

/**
 * Adds routes to the express application instance
 */

// GET /health route for sanity check
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "OK" });
});

export default app;
