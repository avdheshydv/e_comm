const express = require("express");
const router = express.Router();
const productModel = require("../modules/product-model");

// -------------------- CREATE PRODUCT --------------------
router.post("/create", async function (req, res) {
  try {
    const { name, price, description, category, stock } = req.body;

    // Create product
    const product = await productModel.create({
      name,
      price,
      description,
      category,
      stock,
    });

    res.status(201).send(product);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- GET ALL PRODUCTS --------------------
router.get("/", async function (req, res) {
  try {
    const products = await productModel.find();
    res.status(200).send(products);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

//      ------------------- GET SINGLE PRODUCT -------------------         //
router.get("/:id", async function (req, res) {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).send("Product not found");
    res.send(product);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- UPDATE PRODUCT --------------------
router.put("/:id", async function (req, res) {
  try {
    const product = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product) return res.status(404).send("Product not found");

    res.send(product);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -------------------- DELETE PRODUCT --------------------
router.delete("/:id", async function (req, res) {
  try {
    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).send("Product not found");

    res.send("Product deleted successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Serve r Error");
  }
});

module.exports = router;
