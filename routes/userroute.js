const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
// Apne middleware.js ka sahi path check kar lein (agar views mein hai toh "../views/middleware.js")
const { saveRedirectUrl } = require("../middleware.js"); 

// ================= SIGNUP ROUTES =================
router.get("/signup", (req, res) => {
    res.render("users/signup.ejs");
});

router.post("/signup", saveRedirectUrl, async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            let redirectUrl = res.locals.redirectUrl || "/listings";
            res.redirect(redirectUrl);
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
});

// ================= LOGIN ROUTES =================
router.get("/login", (req, res) => {
    res.render("users/login.ejs");
});

router.post(
    "/login",
    saveRedirectUrl, // Passport se PEHLE lagana zaroori hai
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    async (req, res) => {
        req.flash("success", "Welcome back to Wanderlust!");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    }
);

// ================= LOGOUT ROUTE =================
router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    });
});

module.exports = router;
