 
  import jwt from "jsonwebtoken"

  import User from "../model/user.js"

  export const protect = async(req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];


    if(!token) return res.status(401).json({message: " token not found"})

      try{

        const docode = jwt.verify(token, process.env.JWT_SECRATE)
        console.log("docode", docode)

        req.user= await User.findById(docode.id).select("-password ")

        next();


      } catch(err){
        res.status(401).json({ message: "Invalid Or Expired Token"})
      }


  }