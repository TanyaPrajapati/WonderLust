const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/users.js");
const user = require("../models/user.js");

router.route("/signup")
.get(userControllers.renderSignup)
.post( wrapAsync(userControllers.signup));

router.route("/login")
.get(userControllers.renderLogin)
.post(
    saveRedirectUrl, // this middleware reads req.session.redirectUrl
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userControllers.login
);

router
// ✅ LOGOUT
router.get("/logout", userControllers.logout);

module.exports = router;
