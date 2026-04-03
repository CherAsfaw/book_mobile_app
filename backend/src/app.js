import express from "express";
import cors from "cors";
import dbConnection from "./config/db.js";
import dotenv from "dotenv";
dotenv.config();
import authRoute from "./routes/authRoute.js";
import bookRoute from "./routes/bookRoute.js";

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoute);
app.use("/api/books", bookRoute);


// app.get("/", (req, res) => {
//   res.send("Hello World");
// });


const startServer = async () => {
  try {
    await dbConnection.query("SELECT 1");
    console.log("✅ DB Connected");

    app.listen(8000, () => {
  console.log(`Server is running on port ${port}`);
});
  } catch (error) {
    console.error("❌ DB connection failed:", error.message);
  }
};
startServer();