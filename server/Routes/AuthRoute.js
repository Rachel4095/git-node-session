const express=require("express")
const AuthController=require("../controllers/authController")
const router =express.Router()
const verifyJwt=require("../Middleware/verifyjwt")


router.post("/register",AuthController.register)

router.post("/login",AuthController.login)


module.exports=router
