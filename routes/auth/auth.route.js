
const express = require("express");
const Route = express.Router();

Route.get("/register", (req, res, next)=>{
       return res.status(200).json("register api run successfuly")
})


module.exports = Route