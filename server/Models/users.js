
const mongoose = require('mongoose')
const userScema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    userName: {
        type: String,
        required: true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase:true,
        trim:true
    },
    isAdmin: {
        type: Boolean,
        default: false
      },
    roles:{
        type:String,
        enum:['User','Admin'],
        default:'User'
      }
}, {timestamps:true
})
module.exports=mongoose.model('User',userScema)
