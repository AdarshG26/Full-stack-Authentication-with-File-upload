const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    },
    file_name: {
        type: String
    },
    public_id: {
        type: String
    },
    img_url: {
        type: String
    }
})

const Users = mongoose.model('users', userSchema)

module.exports = Users