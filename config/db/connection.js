
// git remote set-url origin git@github.com:AakashDiv/MarketFlow.git
// ssh -T git@github.com
// git push -u origin main

// PORT=5000
//MONGO_URI=mongodb://aakashjavinindia777_db_user:GMjHBeXsHoH1xMNg@ac-vl16r8e-shard-00-00.flura9e.mongodb.net:27017,ac-vl16r8e-shard-00-01.flura9e.mongodb.net:27017,ac-vl16r8e-shard-00-02.flura9e.mongodb.net:27017/ecommerce?ssl=true&replicaSet=atlas-n9skct-shard-0&authSource=admin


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