const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    name : String  , 
    email : String  , 
    published : Number ,
    gener : String

})

module.exports = mongoose.model('Books' , bookSchema)