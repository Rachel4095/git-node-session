
const express=require("express")
const route=express.Router()
const verifyAdmin=require("../Middleware/verifyAdmin")
const controllers=require("../controllers/UserControllers")

// route.post("/",controllers.createNewUser)
route.get("/",verifyAdmin,controllers.getAllUsers)

module.exports = route

