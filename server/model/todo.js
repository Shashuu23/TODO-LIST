const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema({
    message:{
        type:String,
        minlenghth:4,
        maxleghth:20
    }
})

const todoModule = mongoose.model('todo',todoSchema)
module.exports = todoModule;