const express = require("express");

const router = express.Router();

const Product = require("../model/Product");


// GET PRODUCTS

router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
// ADD PRODUCT

router.post("/add", async (req, res) => {

    try {

        const newProduct = new Product(req.body);

        await newProduct.save();

        res.json({
            message: "Product Added"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;