const jwt=require("jsonwebtoken")

const verifyJwt=(req,res,next)=>{
    const authHeader= req.headers.Authorization || req.headers.authorization

    if(!authHeader?.startsWith("Bearer "))
        return res.status(401).json("לא מורשה")

const token=authHeader.split(" ")[1]
jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRETE,
    (err,decod)=>{
        if(err)  return res.status(401).send("forbbiden")
    req.user=decod
    next()
    }
    
)
}

module.exports=verifyJwt