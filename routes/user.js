const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const warpAsync = require("../utils/warpAsync");
const { saveRedirectUrl } = require("../middleware.js");
const usersController = require("../controllers/users.js");


router.route("/signup")
    .get(usersController.renderSignupForm)
    .post(warpAsync(usersController.signup));

router.route("/login")
    .get(usersController.renderLoginForm)
    .post(saveRedirectUrl, warpAsync(usersController.login));

router.get("/logout", usersController.logout);

module.exports = router;