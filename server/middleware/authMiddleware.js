const jwt = require ("jsonwebtoken")

const isAuthenticated=async(req,res,next)=>{
    try {
        const token=req.cookies.token

        if(!token){
            return res.status(404).json({message:"Token not found"})
        }

        const decodedtoken=await jwt.verify(token,process.env.JWT_TOKEN)
        if(!decodedtoken){
            return res.status(404).json({message:"Unauthorised token"})
        }

        req.userId=decodedtoken.userId;
        next()

        
    } catch (error) {
        return res.status(404).json({message:"Error in middleware",error:error.message})
    }
}

module.exports=isAuthenticated;