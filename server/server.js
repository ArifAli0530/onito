const port = 8000;
const express= require("express");
const cors = require("cors");
const bodyparser = require("body-parser");
const { default: mongoose } = require("mongoose");
const app=express();
const authRoutes = require("./routes/auth.js");
const dotenv = require("dotenv")
const { Connectdb } = require("./Config/db")
dotenv.config({path:"./Config/config.env"})
Connectdb();
app.use(cors()) 

app.use(bodyparser.json({
    limit : '100mb',
    extended: true
}))

app.use(bodyparser.urlencoded({
    limit : '100mb',
    extended: true
}));

app.use("/auth",authRoutes);


app.listen(port,()=>{
    console.log('server is running kaifu...');
})