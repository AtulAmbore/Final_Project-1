import { configDotenv } from "dotenv";
import mongoose from "mongoose";

configDotenv();

const {
  PORT,
  MONGODB_URI,
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRE,
  NODE_ENV,
  FRONTEND_URL,
  MONGODB_NAME,
} = process.env;

export const connectMongoDB = async () => {
  try {
    if (!MONGODB_URI) {
      console.log("MONGODB_URI is not defined in env");
      process.exit(1);
    }
    mongoose.connection.on("connected", () => {
      console.log(`MongoDB Connected to : ${mongoose.connection.name}`);
    });
    mongoose.connection.on("error", () => {
      console.log("MongoDB Connection Error");
      process.exit(1);
    });
    await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_NAME,
    });
  } catch (err) {
    console.log(`MongoDB Connection Error : ${err}`);
    process.exit(1);
  }
};
