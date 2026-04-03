import dbConnection from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: "All fields are required",
    });
  }

  try {
    // Check if user exists
    const [existingUser] = await dbConnection.query(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [email, username],
    );

    if (existingUser.length > 0) {
      return res.status(StatusCodes.CONFLICT).json({
        message: "User already exists",
      });
    }

    if (password.length < 8) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Password must be at least 8 characters",
      });
    }

    // add random avatar
    const profileImage = `https://api.dicebear.com/6.x/initials/svg?seed=${username}`;
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await dbConnection.query(
      "INSERT INTO users (username, email, password, profile_image) VALUES (?, ?, ?, ?)",
      [username, email, hashedPassword, profileImage],
    );

    const token = jwt.sign(
      { id: result.insertId, email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(StatusCodes.CREATED).json({
      message: "User registered successfully",
      status: true,
      user: {
        id: result.insertId,
        username,
        email,
      },
      token,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "An unexpected error occurred",
    });
  }
};

// login function
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: "All fields are required",
    });
  }
  try {
    const [user] = await dbConnection.query(
      "SELECT id, email, password, username, profile_image, created_at, updated_at from users WHERE email = ?",
      [email],
    );

    if (user.length === 0) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        status: "fail",
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user[0].password);

    if (!isMatch) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        status: "fail",
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user[0].id, email: user[0].email, username: user[0].username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    return res.status(StatusCodes.OK).json({
      user: {
        id: user[0].id,
        email: user[0].email,
        username: user[0].username,
        profileImage: user[0].profile_image,
        createdAt: user[0].created_at,
        updatedAt: user[0].updated_at,
      },
      status: "success",
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "An unexpected error occurred" });
  }
};
