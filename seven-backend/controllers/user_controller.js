const User = require('../models/user_model');
const jwt = require('jsonwebtoken');
const OTP = require('../models/otp_model');
const sendEmail = require('../utils/sendEmail');

const createToken = (username) => {
    return jwt.sign({ username }, process.env.JWT_SECRET, {
        expiresIn: 60 * 60 * 24 * 365
    });
}

const generateOTP = () => {
    let otp = '';
    for(let i = 0; i < 6; i++){
        otp += Math.floor(Math.random() * 10);
    }
    return otp;
}

const register = async (req, res) => {
    try{
        const { username, password, email } = req.body;
        const otp = generateOTP();
        const newOTP = await OTP.makeOTP(email, otp);
        const user = await User.signUp(username, password, email);
        if(user && (user.isverified)){
            return res.status(400).json({message: "User already exists"});
        }
        await sendEmail(email, otp);
        res.status(201).json({message: "OTP sent successfully"});
    }
    catch(err){
        res.status(400).json({message: err.message});
    }
};

const login = async (req, res) => {
    try{
        const { email, password } = req.body;
        console.log(req.body)
        console.log(email, password);
        const user = await User.signIn(email, password);
        if(user && !user.isverified){
            const newOTP = await OTP.makeOTP(email, generateOTP());
            await sendEmail(email, newOTP.otp);
            return res.status(401).json({message: "User not verified"});
        }
        const token = createToken(user.username);
        res.status(200).json({user, token});
    }
    catch(err){
        res.status(400).json({message: err.message});
    }
}

const oAuth = async (req, res) => {
    try{
        const { username, email, profilePicture, accessToken } = req.body;
        const user = await User.oAuthregister(username, email, profilePicture, accessToken);
        const token = createToken(user.username);
        res.status(200).json({user, token});
    }
    catch(err){
        res.status(400).json({message: err.message});
    }
}

module.exports = {
    register,
    login,
    oAuth
}

