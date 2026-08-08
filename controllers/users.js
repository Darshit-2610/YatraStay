const passport = require("passport");
const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs", { pageTitle: "Signup - YatraStay" });
}

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    console.log("🆕 SIGNUP Attempt:", username);

    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    console.log("✅ User Created:", registeredUser.username);

    req.login(registeredUser, (err) => {
      if (err){ return next(err)};
      req.flash("success", "Welcome to YatraStay!");
      res.redirect("/listings");
    });

  } catch (e) {
    console.log("❌ SIGNUP FAILED:", e.message);
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs", { pageTitle: "Login - YatraStay" });
}

module.exports.login = async (req, res) => {
    const { username, password } = req.body;

    // Find user (include hidden hash/salt fields which have select:false)
    const user = await User.findOne({ username }).select("+hash +salt");

    if (!user) {
      req.flash("error", "Invalid username or password");
      return res.redirect("/login");
    }

    // Check if user has hash/salt
    if (!user.hash || !user.salt) {
      req.flash("error", "Account error - please contact support");
      return res.redirect("/login");
    }

    const authResult = await User.authenticate()(username, password);
    const authenticatedUser = authResult.user;
    const info = authResult.error || authResult.info;
    const err = authResult.error || null;

    if (err || !authenticatedUser) {
      req.flash("error", info && info.message ? info.message : "Invalid username or password");
      return res.redirect("/login");
    }

    // Password correct, log user in
    req.login(authenticatedUser, (loginErr) => {
      if (loginErr) {
        return res.status(500).send("Error logging in");
      }
      req.flash("success", "Welcome back to YatraStay!");

      // Use redirectUrl from middleware, fallback to safe default
      let redirectUrl = res.locals.redirectUrl || "/listings";
      if (redirectUrl === "/login") {
        redirectUrl = "/listings";
      }

      res.redirect(redirectUrl || "/listings");
    });
  }

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
}