import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';


const ConnectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to DB")
    }
    catch(err){
            console.log("DB connenction error",err)
    }
}

export default ConnectDB;