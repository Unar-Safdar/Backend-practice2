const express = require('express');
const app  = express();
app.get("/", function(req, res){
    res.cookie("name", "Unar-safdar")
    res.send("Ok done")
})

app.listen(3000);