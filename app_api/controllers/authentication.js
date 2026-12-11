const passport = require("passport");
const User = require("../models/user"); // Registers the model if it isn't yet

// POST: /register - creates a new user and returns a JSON Web Token
const register = async (req, res) => {
  // Validate message to ensure that name, email, and password are present.
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const user = new User({
    name: req.body.name,
    email: req.body.email,
  });
  user.setPassword(req.body.password); // Stores a salt and a hash, never the password

  try {
    await user.save();
    const token = user.generateJWT();
    return res.status(200).json({ token });
  } catch (err) {
    return res.status(400).json(err);
  }
};

// POST: /login - checks the email and password and returns a JSON Web Token
const login = (req, res) => {
  // Validate message to ensure that email and password are present.
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // Delegate authentication to passport module
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      // Error in Authentication Process
      return res.status(500).json(err);
    }
    if (user) {
      // Auth succeeded - generate JWT and return to caller
      const token = user.generateJWT();
      return res.status(200).json({ token });
    } else {
      // Auth failed return error
      return res.status(401).json(info);
    }
  })(req, res);
};

// Export methods that drive endpoints.
module.exports = {
  register,
  login,
};
