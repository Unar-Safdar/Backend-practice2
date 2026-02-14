const express = require('express');
const dotenv = require('dotenv').config();
const mongos = require("mongoose")
const app = express();
const cookieparser = require('cookie-parser');
const path  = require('path')
mongos.connect(process.env.MONGOSURL).then(()=>{
    console.log("DB connected");
}).catch((err)=>{
    console.log("DB not connected", err);
});


// Middelware
app.use(express.json())
app.use(cookieparser())

const port = 3000;
app.listen(port, ()=>{
    console.log("Server start");
    
})