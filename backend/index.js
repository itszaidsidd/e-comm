import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import {User} from "./Model/User.js"
const app=express();

const connectDB= await mongoose.connect('mongodb://localhost:27017/e-comm')

app.use(express.json())
app.use(cors())

app.post('/register',async(req,res)=>{
    const user = new User(req.body);
    const result = await user.save();
    res.send(result)
});

app.listen(5000)