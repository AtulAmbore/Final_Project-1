import express, { urlencoded } from "express";
import { configDotenv } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectMongoDB } from "./connect.js";
import { authRouter } from "./routers/authRouter.js";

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

const app = express();

app.use(express.json());
app.use(
  urlencoded({
    extended: true,
  })
);
app.use(cookieParser());

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.use("/api/auth", authRouter);

connectMongoDB();
app.listen(PORT, () => {
  console.log(`Server running on addresss http://localhost:${PORT}`);
});
