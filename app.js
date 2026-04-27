import express from "express";
import path from "path";
import connectDb from "./module/db.js";
import userRouter from "./routes/userRouter.js";
import methodOverride from "method-override";
import cookieParser from "cookie-parser";

const app = express();
const PORT = 8080;

connectDb();

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(cookieParser());

app.use("/users", userRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
