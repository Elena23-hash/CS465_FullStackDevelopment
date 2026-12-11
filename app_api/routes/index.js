const express = require("express"); // Express app
const router = express.Router(); // Router logic
const jwt = require("jsonwebtoken"); // Enable JSON Web Tokens

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

// Method to authenticate our JWT. Requests with a missing or invalid
// token are stopped here with a 401 and never reach the controller.
function authenticateJWT(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    console.log("Auth Header Required but NOT PRESENT!");
    return res.status(401).json({ message: "Authorization header required" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
    console.log('Auth Header is not in the form "Bearer <token>"');
    return res.status(401).json({ message: "Bearer token required" });
  }

  jwt.verify(parts[1], process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      return res.status(401).json({ message: "Token validation error" });
    }
    req.auth = verified; // Set the auth param to the decoded object
    next(); // Only continue when the token is valid
  });
}

// define route for our login and register endpoints
router.route("/login").post(authController.login);

router.route("/register").post(authController.register);

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList) // GET is public
  .post(authenticateJWT, tripsController.tripsAddTrip); // POST needs a valid token

// define routes for a single trip - requires the trip code parameter
router
  .route("/trips/:tripCode")
  .get(tripsController.tripsFindByCode) // GET is public
  .put(authenticateJWT, tripsController.tripsUpdateTrip) // PUT needs a valid token
  .delete(authenticateJWT, tripsController.tripsDeleteTrip); // DELETE needs a valid token

module.exports = router;
