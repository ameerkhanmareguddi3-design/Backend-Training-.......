const express=require("express");
const productRoutes = require("./routes/productRoutes");
var cors = require('cors')
const nodemon = require("nodemon");
const app=express();
let cart = [];

app.listen()
app.use("/api/products", productRoutes);
app.use(cors())
require("dotenv").config()
const port=process.env.port
const mongoose=require("mongoose")
const {createAccount,login}=require("./Controlers/user")
app.use(express.json());
app.post("/signin",createAccount)
app.post("/login",login)
app.listen(port,()=>{
    console.log(`server is running port number ${port}`);
})

mongoose.connect(process.env.mongo_url)
    .then(()=>{                                                                                                                                                                                                                                                                                                                                                                                                                                              
        console.log("Database is running");
    })
    .catch((e)=>{
        console.log("something went wrong",e);
    })

