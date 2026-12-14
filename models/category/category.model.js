
const mongoose = require("mongoose");

const categorySchema = mongoose.Schema({
         title:{
             type:String,
             required:true,
             trim: true,
             lowercase: true,
             unique: true,
             index:true
         },

         description:{
             type:String,
             required:true,
             trim: true,
         },

         categoryImage: {
               type:String,
               trim: true,
         },

         parentCategory:{
               type: mongoose.Schema.Types.ObjectId,
               ref: "Category"
         },

         level:{
            type:Number,
            min:1,
            default: 1
         },

}, {timestamps: true})


const Category = mongoose.model("Category", categorySchema);
module.exports = Category