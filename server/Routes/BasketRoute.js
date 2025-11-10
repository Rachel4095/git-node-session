const express=require("express")
const controolers=require("../controllers/basketControllers")
const verify=require("../Middleware/verifyjwt")
const verifyAdmin=require("../Middleware/verifyAdmin")
const Route=express.Router()


Route.get("/",verify,controolers.getBasket)
Route.get("/getAll",verifyAdmin,controolers.getAllBasket)
Route.post("/",verify,controolers.addItem)
Route.delete("/",verify,controolers.deleteItem)
Route.put("/reduce",verify,controolers.reduceItem)
Route.put("/increase",verify,controolers.increaseItem)

module.exports=Route

