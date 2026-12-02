/*
 * config/mongoose.js
 * Connects to MongoDB Atlas using Mongoose and registers the models.
 * Based on the config/mongoose.js example from the class slides.
 */

const config = require('./config');
const mongoose = require('mongoose');

module.exports = function () {
  // stop early with a clear message if the .env file is missing
  if (!config.db) {
    console.error('MONGO_URI is missing. Create a .env file (see .env.example).');
    process.exit(1);
  }

  // newer versions of mongoose return a promise from connect(),
  // so we use .then/.catch to log if the connection worked
  const db = mongoose.connect(config.db)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.error('MongoDB connection error:', err.message));

  // register the Trail model so controllers can use mongoose.model('Trail')
  require('../app/models/trail.server.model');

  return db;
};