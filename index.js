const express = require("express");
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");

const PORT = 9111;
const URL = require("./models/url");

const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");

const { connectToMongoDb } = require("./connect");
connectToMongoDb("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log("MONGODB CONNECTED"),
);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

app.use("/user", userRoute);
app.use("/url", urlRoute);
app.use("/", restrictTo, staticRoute);

app.listen(PORT, () => console.log(`SERVER STARTED AT PORT ${PORT}`));
