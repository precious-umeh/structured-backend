import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGODB_URL;

export default async function connectDatabase() {
  try {
    const dbconnect = await mongoose.connect(mongoUrl);
    console.log(
      "Database connected successfully: " + dbconnect.connection.host
    );
  } catch (error) {
    console.error("Error connecting to database:", error.message);
    process.exit(1);
  }
}
