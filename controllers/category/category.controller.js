

const {
   createCatgoryService,
  getAllCategoriesService,
  singleCategoryService,
  updateCategoryService,
  deleteCategoryService,
} = require("../../services/category/index")
const {ApiResponse, BadRequest, Conflict} = require("../../utils/index")


//create category
const createCategoryController = async(req, res, next)=>{
            try {
                const userId = req.user.userID
                const createCategory = await createCatgoryService(userId, req.body);

                const response = new ApiResponse(201, createCategory, "category create successfully")
            
                return res.status(201).json(response)

            } catch (error) {
                console.log("failed to create category", error.message);
                return next(error)
            }
}



//get all categories 
const getAllCategoryController = async(req, res, next)=>{
               try {
                const allCategory = await getAllCategoriesService(req.query);

                const response = new ApiResponse(200, allCategory, "get all category successfully")
            
                return res.status(200).json(response)

            } catch (error) {
                console.log("failed to get all categories", error.message);
                return next(error)
            }
}


//get single category
const singleCategoryController = async(req, res, next)=>{
 try {
    const categoryId = req.params.id

                const singleCategory = await singleCategoryService(categoryId);

                const response = new ApiResponse(200, singleCategory, "get single category successfully")
            
                return res.status(200).json(response)

            } catch (error) {
                console.log("failed to get single categories", error.message);
                return next(error)
            }
}


//update category 
const updateCategoryController = async(req, res, next)=>{
 try {
              const categoryId = req.params.id;
              const userId = req.user.userID

                const updateCategory = await  updateCategoryService( userId ,categoryId, req.body);

                const response = new ApiResponse(200, updateCategory, "update category successfully")
            
                return res.status(200).json(response)

            } catch (error) {
                console.log("failed to update categories", error.message);
                return next(error)
            }
}


//delete category
const deleteCategoryController = async(req, res, next)=>{
           try {
              const categoryId = req.params.id;
              const userId = req.user.userID

                const deleteCategory = await  deleteCategoryService( userId ,categoryId, req.body);

                const response = new ApiResponse(200, deleteCategory, "delete category successfully")
            
                return res.status(200).json(response)

            } catch (error) {
                console.log("failed to delete categories", error.message);
                return next(error)
            }
}

module.exports = {
    createCategoryController,
    getAllCategoryController,
    singleCategoryController,
    updateCategoryController,
    deleteCategoryController
}