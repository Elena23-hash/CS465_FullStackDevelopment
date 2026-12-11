const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("../models/user"); // Registers the model if it isn't yet

// Local strategy: the user logs in with an email address and a password
passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
    },
    async (username, password, done) => {
      try {
        const user = await User.findOne({ email: username }).exec();
        if (!user) {
          // No user with that email
          return done(null, false, { message: "Incorrect username." });
        }
        if (!user.validPassword(password)) {
          // Wrong password
          return done(null, false, { message: "Incorrect password." });
        }
        return done(null, user); // Success
      } catch (err) {
        return done(err);
      }
    },
  ),
);
