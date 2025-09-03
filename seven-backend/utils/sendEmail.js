const nodeMailer = require('nodemailer');
require("dotenv").config();
const sendEmail = async (email, otp) => {
    try{
        const transporter = nodeMailer.createTransport({
            service: 'gmail',
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASSWORD
            }
        });
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: 'Do not reply to this email',
            text: `
            The OTP to verify your email is ${otp}. The OTP will expire in 10 minutes.
            Regards,
            Team Seven
            `
        };
        console.log("Sending email");
        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully");
    }
    catch(err){
        throw new Error("Error sending email");
    }
}

module.exports = sendEmail;