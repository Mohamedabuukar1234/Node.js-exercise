import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: String,
    email:{ type : String, unique :true},
    age : Number,
     role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
    password : String
})

// hashing before save  inta aana la saving kahor passowor ka dhig hash 

userSchema.pre('save' ,async function(next) {
        // if password has been the same
    if(!this.isModified ('password') ) return next()

        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password , salt)

        

} )


// method to compared method 

userSchema.methods.comparePassword = function (inputPassword){
    return bcrypt.compare(inputPassword , this.password)
}



const User = mongoose.models.exercise3 || mongoose.model('exercise3', userSchema)

export default User

