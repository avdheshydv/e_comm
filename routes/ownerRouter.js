const express = require("express");
const router = express.Router();
const ownerModel = require("../modules/owner-model");

// POST /create route
router.post("/create", async function (req, res) {
  try {
    let owner = await ownerModel.find(); // small 'f'
    if (owner.length > 0) {
      return res.status(400).send("Owner already exists");
    }
    let { Fullname, email, password, gstin } = req.body;
    let createOwner = await ownerModel.create({
      Fullname,
      email,  
      password,
      gstin, 
    });

    res.status(201).send(createOwner);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// Test GET route
router.get("/", function (req, res) {
  res.send("hey it is working");
});
 
module.exports = router;
