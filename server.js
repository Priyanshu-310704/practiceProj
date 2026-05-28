import express from "express"
import dotenv from 'dotenv'
const app=express()
dotenv.config();
app.get('/',async(req,res)=>{
    return res.send("Welcome to the practice project")
})
const PORT=process.env.port||5000;
app.listen(PORT,()=>{
    console.log("App is running at port: ",PORT);
    
})