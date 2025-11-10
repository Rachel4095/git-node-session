const bcrypt = require("bcrypt")
const jwt=require("jsonwebtoken")
const User=require("../Models/users")
const basket=require("../Models/basket")

const register =async (req,res)=>{
    const {name,userName,password,email}=req.body
    if(!name || ! userName|| !password ||!email)
        return res.status(400).json("All fildes are required")
    const duplicateUser=await User.findOne({userName:userName})
    if(duplicateUser)
        return res.status(409).json("duplicate username")
    const hashPassword=await bcrypt.hash(password,10)
    const user=await User.create({name,userName,password:hashPassword,email})
    if(!user)
        return res.status(400).json("bad request")
         const addBasket=await basket.create({user:user._id,items:[]})
        return res.json("user created")

}


const login =async (req,res)=>{
    const {userName,password}=req.body
    if(!userName||!password)
        return res.status(400).json("All fildes are required")
    const foundUser=await User.findOne({userName:userName}).lean()
   
    if(!foundUser)
        return res.status(401).json("name or password is wrong")
    const compare=await bcrypt.compare(password,foundUser.password)
    if(!compare)
        return res.status(401).json("name or password is wrong")
    const userInfo={
        _id:foundUser._id,
        name:foundUser.name,
        userName:foundUser.userName,
        email:foundUser.email,
        roles:foundUser.roles
    }
    const token=await jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRETE)
    res.json({token,user:userInfo})

}
module.exports={register,login}
