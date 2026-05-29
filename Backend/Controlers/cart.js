

import axios from "axios";

function Products() {

    // 👇 PUT HERE
    const addToCart = async (item) => {

        const response = await axios.post(

            "http://localhost:5000/cart",

            item

        );

        alert(response.data.message);

    };


}



let cart = [];


// 🛒 ADD TO CART
app.post("/cart", (req, res) => {

    const product = req.body;

    cart.push(product);

    res.json({
        message: "Product Added",
        cart
    });

});


// 🛒 GET CART
app.get("/cart", (req, res) => {

    res.json(cart);

});


export default Products;