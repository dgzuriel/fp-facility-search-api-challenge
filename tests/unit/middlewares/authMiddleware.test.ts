import { Request, Response, NextFunction } from "express";
import { authMiddleware } from "../../../src/middlewares/authMiddleware";
import { verifyToken, User } from "../../../src/assets/auth";
import { sendError } from "../../../src/utils/responseHelpers";

jest.mock("../../../src/assets/auth", () => ({
  verifyToken: jest.fn(),
}));

jest.mock("../../../src/utils/responseHelpers", () => ({
  sendError: jest.fn(),
}));

const mockedVerifyToken = verifyToken as jest.MockedFunction<
  typeof verifyToken
>;
const mockedSendError = sendError as jest.MockedFunction<typeof sendError>;

describe("authMiddleware (unit)", () => {
  let req: Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      headers: {},
    } as unknown as Request;

    res = {} as Response;
    next = jest.fn();

    jest.clearAllMocks();
  });

  it("returns 401 when Authorization header is missing", async () => {
    await authMiddleware(req, res, next);

    expect(mockedSendError).toHaveBeenCalledTimes(1);
    expect(mockedSendError).toHaveBeenCalledWith(
      res,
      401,
      "Authorization header missing"
    );
    expect(mockedVerifyToken).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 401 when Authorization header has invalid format", async () => {
    req.headers.authorization = "Token some-token";

    await authMiddleware(req, res, next);

    expect(mockedSendError).toHaveBeenCalledTimes(1);
    expect(mockedSendError).toHaveBeenCalledWith(
      res,
      401,
      "Invalid authorization format"
    );
    expect(mockedVerifyToken).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 401 when token is missing after Bearer", async () => {
    // IMPORTANT: single space -> "Bearer " so split(" ") => ["Bearer", ""]
    req.headers.authorization = "Bearer ";

    await authMiddleware(req, res, next);

    expect(mockedSendError).toHaveBeenCalledTimes(1);
    expect(mockedSendError).toHaveBeenCalledWith(res, 401, "No token provided");
    expect(mockedVerifyToken).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 401 when verifyToken throws (invalid token)", async () => {
    req.headers.authorization = "Bearer invalid.token.here";
    mockedVerifyToken.mockRejectedValueOnce(new Error("Invalid token"));

    await authMiddleware(req, res, next);

    expect(mockedVerifyToken).toHaveBeenCalledTimes(1);
    expect(mockedSendError).toHaveBeenCalledTimes(1);
    expect(mockedSendError).toHaveBeenCalledWith(res, 401, "Invalid token");
    expect(next).not.toHaveBeenCalled();
  });

  it("attaches user to req and calls next on valid token", async () => {
    req.headers.authorization = "Bearer valid.token.here";

    const user: User = {
      id: "user-123",
      email: "test@example.com",
      name: "Jane Doe",
      membershipType: "premium",
      memberSince: "2024-01-15",
    };

    mockedVerifyToken.mockResolvedValueOnce(user);

    await authMiddleware(req, res, next);

    expect(mockedVerifyToken).toHaveBeenCalledTimes(1);
    expect(mockedVerifyToken).toHaveBeenCalledWith("valid.token.here");

    // Use `any` in tests to avoid fighting TS over augmented Request type
    expect((req as any).user).toEqual(user);

    expect(mockedSendError).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledTimes(1);
  });
});
