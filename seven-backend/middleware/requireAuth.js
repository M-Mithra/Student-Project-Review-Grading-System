const jwt = require('jsonwebtoken');
const User = require('../models/user_model');

const requireAuth = async (req, res, next) => {
    const { authorization } = req.headers;

    if(!authorization){
        return res.status(401).json({message: "Authentication token missing"});
    }

    const token = authorization.replace("Bearer ", "");

    try{
        const { username } = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findOne({where: {username}});
        next();
    }
    catch(err){
        return res.status(401).json({message: "Request not authorized"});
    }
};

module.exports = requireAuth;


