 import express from "express"
import { login, register } from "../controless/authController.js";

import User from "../model/user.js";
import { protect } from "../middleware/auth.js";

 const router = express.Router();

 router.post('/register' , register)
 router.post('/login' , login)
 

 // protected routes 

 router.get('/profile', protect, (req,res)=>{
   console.log("req.user",req.user)
    res.json(req.user)

 })




 export default router