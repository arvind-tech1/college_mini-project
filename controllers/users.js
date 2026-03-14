const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};


module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.registerUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const newuser = new User({ username, email });
    const registeredUser = await User.register(newuser, password);
    req.login(registeredUser, (err) => {
      if (err) {
      return next(err);
      }
      req.flash("success", "Welcome to Wanderlust!");
      res.redirect("/listings");
    });

  } catch (err) {

    //  Duplicate Email Error
    if (err.code === 11000) {
      req.flash("error", "An account with this email already exists.");
      return res.redirect("/signup");
    }

    //  Duplicate Username Error (passport-local-mongoose)
    if (err.name === "UserExistsError") {
      req.flash("error", "Username already taken. Please choose another.");
      return res.redirect("/signup");
    }

    // Other errors
    req.flash("error", err.message);
    return res.redirect("/signup");
  }
};

module.exports.loginUser = async(req, res) => {
  req.flash("success", "Welcome back to Wonderlust!");
  res.redirect(res.locals.returnTo || "/listings");
};


module.exports.logoutUser =  (req, res) => {
  req.logout((err) => {
    if (err) {
      req.flash("error", "Error logging out. Please try again.");
      return res.redirect("/listings");
    }
    req.flash("success", "You have been logged out.");
    res.redirect("/listings");
  });
};

