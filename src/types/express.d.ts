declare namespace Express {
  export interface Request {
    user?: import("../../src/assets/auth").User;
  }
}
