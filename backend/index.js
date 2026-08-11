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
    let result = await user.save();
    result = result.toObject();
    delete result.password;
    res.send(result)
});
app.post('/login',async(req,res)=>{
    if(req.body.password && req.body.email){

        let user=await User.findOne(req.body).select('-password')
        if(user){
            res.send(user)
        }else{
            res.send({result:'No User Found'})
        }
    }else{
        res.send({result:'No user found'})
    }
});

app.listen(5000)