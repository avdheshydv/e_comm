
const express = require("express");
const router = express.Router();
const userModel = require("../modules/user-model");
const bcrypt = require("bcrypt");
const saltRounds = 10;
const myPlaintextPassword = "s0//P4$$w0rD";
const someOtherPlaintextPassword = "not_bacon";

// -------------------- REGISTER USER --------------------
router.post("/register", async (req, res) => {
  try {
      const { fullname, email, password } = req.body;
      bcrypt.genSalt(saltRounds, function (err, salt) {
        bcrypt.hash(myPlaintextPassword, salt, function (err, hash) {
          // Store hash in your password DB.
        });
      });   

    // Email already exists?
    const user = await userModel.findOne({ email });
    if (user) {
      return res.status(400).send("Email already exists");
    }
    const newUser = await userModel.create({
      fullname,
      email,
      password,
    });

    res.status(201).send(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- LOGIN USER --------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).send("User not found");

    if (user.password !== password) {
      return res.status(400).send("Incorrect password");
    }

    res.send("Login successful");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- GET ALL USERS --------------------
router.get("/", async (req, res) => {
  try {
    const users = await userModel.find();
    res.send(users);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- GET SINGLE USER --------------------
router.get("/:id", async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) return res.status(404).send("User not found");

    res.send(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- DELETE USER --------------------
router.delete("/:id", async (req, res) => {
  try {
    const user = await userModel.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).send("User not found");

    res.send("User deleted successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
