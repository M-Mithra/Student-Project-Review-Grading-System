const OTP = require('../models/otp_model');
const User = require('../models/user_model');
const generateOTP = () => {
    let otp = '';
    for(let i = 0; i < 6; i++){
        otp += Math.floor(Math.random() * 10);
    }
    return otp;
}

const createOTP = async (req, res) => {
    try{
        const { email } = req.body;
        const otp = generateOTP();
        const newOTP = await OTP.createOTP(email, otp);
        res.status(201).json({message: "OTP created successfully"});
    }
    catch(err){
        res.status(400).json({message: err.message});
    }
}

const checkOTP = async (req, res) => {
    try{
        const { email, otp } = req.body;
        const existingOTP = await OTP.getOTP(email);
        // check if the otp has been generated 10 minutes ago
        const currentTime = new Date();
        const otpTime = new Date(existingOTP.createdAt);
        const diff = currentTime - otpTime;
        const minutes = Math.floor((diff/1000)/60);
        if(minutes > 10){
            return res.status(400).json({message: "OTP expired"});
        }
        console.log(existingOTP.otp, otp)
        if(existingOTP.otp === otp){
            // update user isverified
            const user = await User.findOne({
                where: {
                    email: email
                }
            });
            user.isverified = true;
            await user.save();
            res.status(200).json({message: "OTP verified successfully"});
        }
        else{
            res.status(400).json({message: "OTP verification failed"});
        }

    }
    catch(err){
        res.status(400).json({message: err.message});
    }
}

module.exports = {
    createOTP,
    checkOTP
}
