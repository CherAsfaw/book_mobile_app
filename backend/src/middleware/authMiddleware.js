import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { StatusCodes } from "http-status-codes";
dotenv.config();

export const authMiddleware = (req, res, next) => {
  try {
    console.log(req.headers);

    const authHeader = req.headers.authorization;

    // ✅ Check header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(StatusCodes.FORBIDDEN).json({
        status: "fail",
        message: "No or invalid token format"
      });
    }

    // ✅ Extract token
    const token = authHeader.split(" ")[1];

    // ✅ Verify token (NO callback)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach user
    req.user = decoded;

    next();

  } catch (error) {
    return res.status(StatusCodes.FORBIDDEN).json({
      status: "fail",
      message: "Invalid or expired token"
    });
  }
};