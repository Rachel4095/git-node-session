
const Product=require("../Models/products")



const getAllProducte=async(req,res)=>{
    const products=await Product.find().lean()
    if(!products?.length)
        res.status(400).json("no products")
    console.log("iiiiiii");
    
    res.json(products)
}

const getCategorey=async(req,res)=>{
    const{category}=req.params
    const products=await Product.find({category:category}).lean()
    res.json(products)
}
const getTheProducte=async(req,res)=>{
    console.log("Params:", req.params);
    const{id}=req.params
    console.log(id)
    const product=await Product.findById(id)
    console.log(product)
    res.json(product)
}


const addProducte=async(req,res)=>{
    const{name,description,category,price,imageUrl,rating,inventoryStatus}=req.body
    if(!name||!description||!category||!price||!imageUrl)
        return res.status(401).json("all fildes are requird")
    await Product.create({name,description,category,price,imageUrl,rating,inventoryStatus})
    res.json("the producte is added")
}

const deleteProducte=async(req,res)=>{
    const {name}=req.body
    const found=await Product.findOne({name:name}).lean()
    if(!found)
        return res.status(400).json("undeifinde")
    await Product.deleteOne(found)
    res.json("the producte is deleted")
}

const updateProducte=async (req,res)=>{
    const{id}=req.params
    const update=req.body
    const found=await Product.findOneAndUpdate({_id:id},update,{new:true,runValidators: true})
    if(!found)
        return res.status(400).json("the product is undeifinde")
    res.json("complete")
}

module.exports={addProducte,deleteProducte,getAllProducte,updateProducte,getCategorey,getTheProducte}