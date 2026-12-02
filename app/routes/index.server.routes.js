/*
 * app/routes/index.server.routes.js
 * Route for the home (splash) page.
 * Uses the module.exports = function(app) pattern from the class slides.
 */

const index = require('../controllers/index.server.controller');

module.exports = function (app) {
  app.get('/', index.render);
};