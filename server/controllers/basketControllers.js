const basket = require("../Models/basket")
const Products = require("../Models/products")

const getAllBasket = async (req, res) => {
    const items = await basket.find().lean()
    if (!items?.length)
        return res.status(400).json("the basket is emptey")
    res.json(items)
}

const getBasket = async (req, res) => {
    const currBasket = await basket.findOne({ user: req.user._id }).populate('items.products')
    res.send(currBasket)
}

const addItem = async (req, res) => { 
    const { id, quantity } = req.body
    if(!req.user || !req.user._id)
        return res.status(401).json( { message: "משתמש לא מחובר" });
    const product = await Products.findById(id)
    if (!product)
        return res.status(404).json("the producte is undefinde")
    console.log(product)
    const currBasket = await basket.findOne({ user: req.user._id })
    if (!currBasket){
      return  res.status(401).json("errorrr")}
    const found = currBasket.items.find(items => items.products.toString() === product._id.toString())
    if (!found)
        currBasket.items.push({ products: product._id, quantity })
    else {
        found.quantity += quantity
    }
    await currBasket.save()
    res.send(currBasket.items)
}


const deleteItem = async (req, res) => {
    const currBasket = await basket.findOne({ user: req.user._id })
    const { id } = req.body
    currBasket.items = currBasket.items.filter(item => item.products._id.toString() != id)
    await currBasket.save()
    res.json(currBasket)
}
const reduceItem = async (req, res) => {
    const currBasket = await basket.findOne({ user: req.user._id })
    const { _id } = req.body
    const found = currBasket.items.find(item => item.products._id.toString() === _id)
    if (found.quantity == 1)
        currBasket.items = currBasket.items.filter(item => item.products._id.toString() != _id)
    else
        found.quantity -= 1
    await currBasket.save()
    res.json(currBasket)

}
const increaseItem = async (req, res) => {
    const currBasket = await basket.findOne({ user: req.user._id })
    const { _id } = req.body
    const found = currBasket.items.find(item => item.products._id.toString() === _id)
    found.quantity += 1
    await currBasket.save()
    res.send(currBasket)
}
module.exports = { getAllBasket, addItem, deleteItem, getBasket, reduceItem, increaseItem }
