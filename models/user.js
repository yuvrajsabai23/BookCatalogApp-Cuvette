import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const userSchema = mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    }
},{timestamps : true})

export const user = mongoose.model("users",userSchema);