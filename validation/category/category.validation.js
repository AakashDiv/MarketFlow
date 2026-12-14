
const {BadRequest} = require("../../utils/index")

const categoryValidation = (req, res, next)=>{
    const{title, description, categoryImage, parentCategory} = req.body;

      if(!title || typeof title !== "string" ||
        !description || typeof description !== "string")
      {
          return next(new BadRequest("please provide required fileds"))
      }

      if(categoryImage &&  categoryImage !== undefined ||  categoryImage !== null ||
        typeof categoryImage !== "string"
      ){ 
          return next(new BadRequest("image url should be valide"))
      }

 
      if(parentCategory &&  parentCategory !== undefined ||  parentCategory !== null ||
        typeof parentCategory !== "string")
        {
               return next(new BadRequest("please provide valide parent category id"))
        }
      


        req.body.title = title.trim().toLowerCase();
        req.body.description = description.trim().toLowerCase()
 
        return next()

}

module.exports = categoryValidation