
const express=require("express")
const controllers=require("../controllers/productsControllers")
const route=express.Router()
const verifyAdmin=require("../Middleware/verifyAdmin")
route.get("/",controllers.getAllProducte)
route.get("/:category",controllers.getCategorey)
route.get("/getTheProducte/:id",controllers.getTheProducte)
route.post("/",verifyAdmin,controllers.addProducte)
route.delete("/",verifyAdmin,controllers.deleteProducte)
route.put("/:id",verifyAdmin,controllers.updateProducte)

module.exports=route

