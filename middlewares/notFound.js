
const notFound = async(req, res , next)=>{
       return res.status(404).json({
           message:"route not found",
           status:404,
           success:false
       })
}

module.exports = notFound