const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
     type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
  },
    
    description: {
      type: String,
      default: "No description provided",
    },

    category: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    image: {
      type: String,
      default: "", // can store cloudinary/image URL
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
