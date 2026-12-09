const mongoose =require("mongoose");

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,);
        console.log("MongoDB connected to student_api db ");   
    }
    catch(err){
        console.error("failed to connect to mongodb:", err.message);
        process.exit(1);
    }   
};

module.exports=connectDB;