const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
const ownersRouter = require("./routes/ownerRouter");
const userRouters= require("./routes/usersRouter");
const productsRouter = require("./routes/productsRouter");
const db = require("./config/mongoose-connection"); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.use("/owner", ownersRouter);
app.use("/users", userRouters);
app.use("/products", productsRouter);
app.listen(3000, function () {
    console.log("Server is running on port 3000");
});