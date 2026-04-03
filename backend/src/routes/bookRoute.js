import express from "express";
import { addBook, deleteBook, getAllBooks, getMyBooks } from "../controllers/book.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", authMiddleware, addBook);
router.get("/", authMiddleware, getAllBooks);
router.delete("/:id", authMiddleware, deleteBook);
router.get("/user", authMiddleware, getMyBooks);

export default router;

