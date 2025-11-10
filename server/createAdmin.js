const bcrtpt=require("bcrypt")
const User=require("./Models/users")
const Basket=require("./Models/basket")
const createAdmin=async(req,res)=>{
    const existingAdmin=await User.findOne({roles:'Admin',isAdmin:true})
    if(existingAdmin) return
    const password=await bcrtpt.hash("216197913",10)
    
const addAdmin=await User.create({
    name:"rachel gross",
    userName:"rachel gross",
    password:password,
    email:"r0534164095@gmail.com",
    isAdmin:true,
    roles:'Admin'

})

const createBasket=await Basket.create({
    user:addAdmin._id,
    items:[]
})
}
module.exports=createAdmin