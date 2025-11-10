require("dotenv").config()
const express = require("express")
const cors=require("cors")
const corsOptions=require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const createAdmin=require("./createAdmin")
const PORT = process.env.PORT || 2500
const app = express()
connectDB()

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))
createAdmin()

app.use("/api/user",require("./Routes/UserRoute"))
app.use("/api/auth",require("./Routes/AuthRoute"))
app.use("/api/basket",require("./Routes/BasketRoute"))
app.use("/api/products",require("./Routes/ProducteRoute"))

app.listen(PORT, ()=>console.log(`server running on ${PORT}`))
