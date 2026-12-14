
const {ApiResponse, BadRequest, Conflict} = require("../../utils/index")


//create category
const createCategoryController = async(req, res, next)=>{
            try {
                


            } catch (error) {
                console.log("failed to create category", error.message);
                return next(error)
            }
}



//get all categories 
const getAllCategoryController = async(req, res, next)=>{

}


//get single category
const singleCategoryController = async(req, res, next)=>{

}


//update category 
const updateCategoryController = async(req, res, next)=>{

}


//delete category
const deleteCategoryController = async(req, res, next)=>{

}

module.exports = {
    createCategoryController,
    getAllCategoryController,
    singleCategoryController,
    updateCategoryController,
    deleteCategoryController
}