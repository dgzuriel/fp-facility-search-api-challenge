import { Request, Response, NextFunction } from "express";
import { verifyToken, User } from "../assets/auth";
import { sendError } from "../utils/responseHelpers";

//This middleware is used to authenticate requests to the API.
export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  // Missing header
  if (!authHeader) {
    return sendError(res, 401, "Authorization header missing");
  }

  // malformed format (not Bearer <token>)
  const authHeaderParts = authHeader.split(" ");

  if (authHeaderParts.length !== 2 || authHeaderParts[0] !== "Bearer") {
    return sendError(res, 401, "Invalid authorization format");
  }

  const token = authHeaderParts[1];

  // Missing token (e.g., “Bearer ”)
  if (!token.trim()) {
    return sendError(res, 401, "No token provided");
  }

  // Attempt token verification
  try {
    const user: User = await verifyToken(token);
    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 401, "Invalid token");
  }
}
