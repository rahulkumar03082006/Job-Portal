import jwt from "jsonwebtoken"

export const isAuthenticated = async(req , resp , next)=>{
    try {
        const token = req.cookies.token;
        console.log("Token:", token);
        if(!token){
            return resp.status(401).json({
                message : "unauthorized",
                succcess : false
            })
        }
        const decoded = await jwt.verify(token , process.env.JWT_SECRET)
        if(!decoded){
            return resp.status(401).json({
                message : "invalid token",
                succcess : false
            })
        }
        req.id = decoded.userId;
        next()
    } catch (error) {
        console.log("error in isAuthenticated" , error);
    }
}