
const mongoose = require("mongoose");
// const dbgr = require("debug")("development:mongoose");  
const config = require("config");
mongoose
  .connect(`${config.get("MONGODB_URL")}/ecommerce`)
  .then(function () {
    console.log("MongoDB Connected Successfully");
  })
  .catch(function (err) {
    console.log("MongoDB Connection Error:", err);
  });

module.exports = mongoose.connection;
