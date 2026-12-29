import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
const app = express()
dotenv.config()
const  port = process.env.port || 6000


import authoRouter from './routes/auth.js'
import AdminRoutes from  './routes/admin.js'


app.use(cors())
app.use(express.json())

app.use(express.json())

app.use('/auth', authoRouter)
app.use('/admin', AdminRoutes)




mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log(" 😍Server is Connecting "))
.catch((err)=> console.log("🥲 server is not connecting "))


app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`)
})