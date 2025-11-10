
//const express=require("express")
const User=require("../Models/users")

// const createNewUser=async(req,res)=>{
//     const{name,userName,password,email}=req.body
//     if(!name || !userName || !password || !email)
//         return res.status(400).send( 'all the fileds are required' )
//     const user=await User.create({name,userName,password,email})
//     if(user){
//      const addBasket=await basket.create({user:user._id,items:[]})
//      console.log(addBasket);
//         return res.status(201).send("user created")
//     }

// }


const getAllUsers=async(req,res)=>{
    const users=await User.find().lean()
    if(!users?.length)
        return res.status(400).json( 'No user found ' )
    res.json(users)
}
module.exports={getAllUsers}

