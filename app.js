import express from "express";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use((req, res, next) => {
  console.log("App level middleware");
  next();
});


app.use("/api/users", userRoutes);
app.use(errorHandler);

export default app;
