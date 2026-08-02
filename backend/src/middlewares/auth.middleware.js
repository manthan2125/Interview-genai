const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model") ;
const blacklistTokenModel = require("../models/blacklist.model.js");

async function authUser(req, res, next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided"
        });
    };

    const isTokenBlacklisted = await blacklistTokenModel.findOne({ token });
    if(isTokenBlacklisted){
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    try{  // token validation
        const decoded = await jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next()
    }
    catch(err){
        return res.status(401).json({
            message: "Invalid token"
        })
    }


}

module.exports = {
    authUser,
}
