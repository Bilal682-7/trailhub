/*
 * server.js
 * TrailHub - INFR3120 Assignment 3
 * Entry point of the app. Structure follows the class slides
 * (MongoDB / Mongoose lecture): load mongoose config first, then express config.
 */

// load the variables from the .env file into process.env (MONGO_URI, PORT)
require('dotenv').config();

// default to development mode if NODE_ENV is not set
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

const configureMongoose = require('./config/mongoose');
const configureExpress = require('./config/express');

// mongoose has to be configured BEFORE express so the models are registered
// before any controller tries to use them (from the slides)
const db = configureMongoose();
const app = configureExpress();

// Render gives us the port in process.env.PORT, locally we use 3000
const port = process.env.PORT || 3000;
app.listen(port);

module.exports = app;
console.log('Server running at http://localhost:' + port + '/');