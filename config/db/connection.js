
const mongoose = require("mongoose");

const connectDB = async(URI)=>{
       try {
           await mongoose.connect(URI);
           console.log("Mongodb connect successfuly")
       } catch (error) {
        console.log("failed to connect to database", error.message)
             throw new Error("failed to connect database", error.message)
       }
}

const disconnectDB = async(URI)=>{
     try {
           await mongoose.disconnect(URI);
           console.log("Mongodb disconnect successfully")
     } catch (error) {
        console.log("failed to disconnect to database", error.message)
        throw new Error("failed to disconnect to database", error.message)
     }
}


module.exports = {connectDB, disconnectDB}