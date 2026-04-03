import mysql2 from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();
const { DB_HOST, DB_USER, PASSWORD, DB_NAME } = process.env;

const dbConnection = mysql2.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: PASSWORD,
  database: DB_NAME
}); 
export default dbConnection;