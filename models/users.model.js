const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name:String,
    email:String,
    password:String,
    gender: String,
    image:String,
    about:String,
    craete_at:String,
    update_at:String,
    isActive:{
        type:Boolean,
        default:true
    },
    isDelete:{
        type:Boolean,
        default:false
    }
})

module.exports=mongoose.model('users',  userSchema, 'users');