import dbConnection from "../config/db.js";
import { StatusCodes } from "http-status-codes";
import cloudinary from "../config/cloudinary.js";

// function to a add book
export const addBook = async (req, res) => {
  try {
    const { title, author, description, caption, image, rating } = req.body;

    // ✅ 1. Validation
    if (!title || !rating || !author || !description || !image || !caption) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "All field are required"
      });
    }

    // ✅ 2. Rating validation (important)
    if (rating < 1 || rating > 5) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Rating must be between 1 and 5"
      });
    }

    // ✅ 3. Get user_id (from auth middleware / token)
    const userId = req.user?.id; // make sure you set this in middleware

    if (!userId) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "Unauthorized"
      });
    }

    // upload image to cloudinary and get the URL (if you are using cloudinary)
    const uploadResponse = await cloudinary.uploader.upload(image);
    const imageUrl = uploadResponse.secure_url;
    // ✅ 4. Insert into DB
    const sql = `
      INSERT INTO books (title, author, description, caption, image, user_id, rating)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await dbConnection.execute(sql, [
      title,
      author,
      description,
      caption,
      imageUrl,
      userId,
      rating
    ]);

    // ✅ 5. Success response
    return res.status(201).json({
      message: "Book added successfully",
      bookId: result.insertId
    });

  } catch (error) {
    // 🔥 Handle duplicate error
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        status:"fail",
        message: "You already added this book"
      });
    }
    console.error(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};
// function to get all books
// pagination infinite scroll or loading
export const getAllBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // 1️⃣ Get total number of books
    const countSql = "SELECT COUNT(*) AS total FROM books";
    const [countResult] = await dbConnection.execute(countSql);
    const totalBooks = countResult[0].total;

    // 2️⃣ Calculate total pages
    const totalPages = Math.ceil(totalBooks / limit);

    // 3️⃣ Get paginated books + user info
    const sql = `
      SELECT 
        books.*, 
        users.username, 
        users.profile_image
      FROM books
      JOIN users ON books.user_id = users.id
      ORDER BY books.created_at DESC
      LIMIT ? OFFSET ?
    `;

    const [books] = await dbConnection.execute(sql, [limit, offset]);

    return res.status(200).json({
      status: "success",
      page,
      limit,
      totalBooks,
      totalPages,
      data: books,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Server error",
    });
  }
};
export const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const userId = req.user.id;

    // 1️⃣ Check if book exists
    const [bookResult] = await dbConnection.execute(
      "SELECT user_id FROM books WHERE id = ?",
      [bookId]
    );

    if (bookResult.length === 0) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    const book = bookResult[0];

    // 2️⃣ Check ownership
    if (book.user_id !== userId) {
      return res.status(StatusCodes.FORBIDDEN).json({
        message: "You are not authorized to delete this book",
      });
    }
        // 3️⃣ Delete image from Cloudinary (if exists)
    if (book.public_id) {
      await cloudinary.uploader.destroy(book.public_id);
    }

    // 3️⃣ Delete book
    await dbConnection.execute("DELETE FROM books WHERE id = ?", [bookId]);

    return res.status(StatusCodes.OK).json({
      message: "Book deleted successfully",
    });

  } catch (error) {
    console.error(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Server error",
    });
  }
};

export const getMyBooks = async (req, res) => {
  try {
    const userId = req.user.id;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // total count
    const [countResult] = await dbConnection.execute(
      "SELECT COUNT(*) AS total FROM books WHERE user_id = ?",
      [userId]
    );

    const totalBooks = countResult[0].total;
    const totalPages = Math.ceil(totalBooks / limit);

    // fetch books
    const sql = `
      SELECT 
        books.*, 
        users.username, 
        users.profile_image
      FROM books
      JOIN users ON books.user_id = users.id
      WHERE books.user_id = ?
      ORDER BY books.created_at DESC
      LIMIT ? OFFSET ?
    `;

    const [books] = await dbConnection.execute(sql, [
      userId,
      limit,
      offset,
    ]);

    return res.status(200).json({
      status: "success",
      page,
      limit,
      totalBooks,
      totalPages,
      data: books,
    });

  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Server error",
    });
  }
};