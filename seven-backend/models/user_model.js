const db = require("../db");
const bcrypt = require("bcrypt");
const validator = require("validator");

const SALT_ROUNDS = 10;

const User = db.sequelize.define("User", {
  username: {
    type: db.Sequelize.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: db.Sequelize.STRING,
    allowNull: true,
  },
  email: {
    type: db.Sequelize.STRING,
    allowNull: true,
    unique: true,
  },
  profilePicture: {
    type: db.Sequelize.STRING,
    allowNull: true,
  },
  projects: {
    type: db.Sequelize.JSON,
    allowNull: true,
  },
  accessToken: {
    type: db.Sequelize.STRING,
    allowNull: true,
  },
  isverified: {
    type: db.Sequelize.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
});

db.sequelize
  .sync()
  .then(() => {
    console.log("User table created successfully");
  })
  .catch((error) => {
    console.error("Error creating User table:", error);
  });

User.signUp = async function (username, password, email) {
  try {
    if (!username || !password || !email) {
      throw new Error("Missing Credentials");
    }

    if (!validator.isEmail(email)) {
      throw new Error("Invalid Email");
    }

    if (!validator.isStrongPassword(password)) {
      throw Error(
        "Password is not strong enough (\n" +
        "Password must contain at least 8 characters, 1 uppercase, 1 lowercase, 1 number and 1 symbol)"
      );
    }

    // check if email exists
    console.log("Checking if email exists")
    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail && (existingEmail.isverified)) {
      throw new Error("Email already exists");
    }

    // check if username exists
    console.log("Checking if username exists")
    const existingUsername = await User.findOne({ where: { username } });
    if (existingUsername && (existingUsername.isverified)) {
      throw new Error("Username already exists");
    }


    if (existingEmail) {
      if ((existingEmail === existingUsername !== null)) {
        return existingEmail;
      }
      else {
        throw new Error("Credentials already exist");
      }
    }

    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hash = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      password: hash,
      email,
    });

    return user;
  } catch (error) {
    // Handle errors within the function and return them
    throw error;
  }
};

User.signIn = async function (email, password) {
  if (!email || !password) {
    throw new Error("Missing Credential");
  }

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error("User does not exist");
    }


    if (!user.password) {
      throw new Error("User signed in with OAuth");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error("Incorrect Password");
    }

    return user;
  } catch (error) {
    throw error;
  }
};

User.oAuthregister = async function (username, email, profilePicture, accessToken) {
  try {
    if (!username) {
      throw new Error("Missing Username");
    }

    console.log("Checking if email exists")
    let existingEmail = await User.findOne({ where: { email } });
    if(email == null){
      existingEmail = null;
    }

    // check if username exists
    console.log("Checking if username exists")
    const existingUsername = await User.findOne({ where: { username } });

    if (existingEmail) {
      if ((existingEmail === existingUsername !== null)) {
        if (existingEmail.isverified === false) {
          existingEmail.isverified = true;
          if (profilePicture) {
            existingEmail.profilePicture = profilePicture;
          }
          if (accessToken) {
            existingEmail.accessToken = accessToken;
          }
          if (existingEmail.password) {
            existingEmail.password = null;
          }
          await existingEmail.save();
        }
        console.log(existingEmail);
        return existingEmail;
      }
      else {
        throw new Error("Credentials already exist");
      }
    }
    else if(existingUsername){
      if(existingUsername.isverified === false){
        existingUsername.isverified = true;
        if (profilePicture) {
          existingUsername.profilePicture = profilePicture;
        }
        if (accessToken) {
          existingUsername.accessToken = accessToken;
        }
        if (existingUsername.password) {
          existingUsername.password = null;
        }
        await existingUsername.save();
      }
      console.log(existingUsername);
      return existingUsername;
    }
    
    const user = await User.create({
      username,
      email,
      profilePicture,
      accessToken
    });
    user.isverified = true;
    await user.save();
    console.log(user);
    return user;
  }
  catch (error) {
    throw error;
  }
}


module.exports = User;
