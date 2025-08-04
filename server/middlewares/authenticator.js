const jwt = require("jsonwebtoken");
const User = require("../models/User.js");

exports.authenticator = async(req,res,next)=>{
try {
    const token = req.headers.authorization.split(" ")[1];
    const verified = jwt.verify(token, "mk");
    const user = await User.findOne({email:verified.email});
    req.userId=user._id;
    next();
} catch (error) {
    console.log(error);
    res.status(401).send("invalid token");
}
}