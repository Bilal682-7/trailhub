/*
 * app/controllers/index.server.controller.js
 * Controller for the home (splash) page.
 */

const Trail = require('mongoose').model('Trail');

// GET /  -> show the splash page with a count of trails in the database
exports.render = async function (req, res, next) {
  try {
    const trailCount = await Trail.countDocuments();
    res.render('index', { title: 'Home', page: 'home', trailCount: trailCount });
  } catch (err) {
    // if the database is not reachable still show the home page
    res.render('index', { title: 'Home', page: 'home', trailCount: 0 });
  }
};