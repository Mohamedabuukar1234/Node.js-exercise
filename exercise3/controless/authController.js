import User from "../model/User.js"
import { genarateToken } from "../utils/generateToken.js";
  
export const register =  async(req,res,next)=>{
    let {name, email , password , age , role} = req.body
    
    try{
        email= email.toLowerCase();
        const exist = await User.findOne({email})
        if(exist)return res.status(400).json({message : "email all ready use "}) 

            const user = await User.create({name , email  ,  role , password})
            const token = genarateToken(user._id)

           res.status(201).json({token})


    }
    catch(err){

        next(err)
    }

}

export const login = async (req,res,next) => {
    let {email , password} = req.body

    try{
        email = email.toLowerCase()
        const user = await User.findOne({email})
        if(!user || !(await user.comparePassword (password)))
            return res.status(401).send({message :"invalid email or password"})

            console.log("login form " ,user)

            const token = genarateToken(user. _id)
            res.json({token})

    }
    catch(err){
        next(err)
    }
}

