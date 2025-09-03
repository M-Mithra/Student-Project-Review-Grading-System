const db = require("../db");

const OTP = db.sequelize.define("OTP", {
  email: {
    type: db.Sequelize.STRING,
    allowNull: false,
    unique: true,
  },
  otp: {
    type: db.Sequelize.STRING,
    allowNull: false,
  },
});

db.sequelize
  .sync()
  .then(() => {
    console.log("OTP table created successfully");
  })
  .catch((error) => {
    console.error("Error creating OTP table:", error);
  });

OTP.makeOTP = async function (email, otp) {
  try {
    if (!email || !otp) {
      throw new Error("Missing Credentials");
    }

    // check if email already exists
    const existingOTP = await OTP.findOne({
      where: {
        email: email,
      },
    });

    if (existingOTP) {
      // update the otp
      existingOTP.otp = otp;
      await existingOTP.save();
      return existingOTP;
    }

    // create new otp
    const newOTP = await OTP.create({
      email: email,
      otp: otp,
    });

    return newOTP;
  } catch (error) {
    console.error("Error creating OTP:", error);
    return null;
  }
};

OTP.getOTP = async function (email) {
  try {
    if (!email) {
      throw new Error("Missing Credentials");
    }

    // check if email already exists
    const existingOTP = await OTP.findOne({
      where: {
        email: email,
      },
    });

    return existingOTP;
  } catch (error) {
    console.error("Error getting OTP:", error);
    return null;
  }
};


module.exports = OTP;
