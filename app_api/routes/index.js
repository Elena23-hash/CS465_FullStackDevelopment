const express = require("express"); // Express app
const router = express.Router(); // Router logic

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList) // GET Method routes tripsList
  .post(tripsController.tripsAddTrip); // POST Method adds a trip

// define routes for a single trip - requires the trip code parameter
router
  .route("/trips/:tripCode")
  .get(tripsController.tripsFindByCode) // GET Method routes tripsFindByCode
  .put(tripsController.tripsUpdateTrip) // PUT Method updates a trip
  .delete(tripsController.tripsDeleteTrip); // DELETE Method deletes a trip

module.exports = router;
