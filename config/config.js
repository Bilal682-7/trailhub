/*
 * config/config.js
 * Holds the app settings. The real values come from the .env file
 * so the MongoDB username and password are NOT in the code or on GitHub.
 */

module.exports = {
  // MongoDB Atlas connection string, stored in .env as MONGO_URI
  db: process.env.MONGO_URI
};