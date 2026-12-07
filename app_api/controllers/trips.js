const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

// GET: /trips - lists all the trips
// Regardless of outcome, response must include HTTP status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}) // No filter, return all records
      .exec();

    if (!q) {
      // Database returned no data
      return res.status(404).json({ message: "No trips found" });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.find({ code: req.params.tripCode }) // Return single record
      .exec();

    if (!q || q.length === 0) {
      // No trip with that code
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// POST: /trips - Adds a new Trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = new Trip({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description,
    });

    const q = await newTrip.save();
    return res.status(201).json(q); // Return the new trip
  } catch (err) {
    return res.status(400).json(err); // Missing or invalid data
  }
};

// PUT: /trips/:tripCode - Updates an existing Trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const q = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
      { new: true, runValidators: true }, // Return the updated trip
    ).exec();

    if (!q) {
      // No trip with that code
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(400).json(err);
  }
};

// DELETE: /trips/:tripCode - Deletes a Trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const q = await Model.findOneAndDelete({
      code: req.params.tripCode,
    }).exec();

    if (!q) {
      // No trip with that code
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json({ message: "Trip deleted", trip: q });
  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip,
};
