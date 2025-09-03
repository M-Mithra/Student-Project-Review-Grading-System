const express = require("express")

const router = express.Router()

const {
    register, 
    login,
    oAuth
} = require("../controllers/user_controller")

router.post("/register", register)

router.post("/login", login)

router.post("/oauth", oAuth)

module.exports =  router