/*
 * app/routes/trails.server.routes.js
 * Routes for all the trail CRUD pages.
 * Uses app.route() chaining like the users.server.routes.js example in the slides.
 */

const trails = require('../controllers/trails.server.controller');

module.exports = function (app) {
  // list all trails (Read) + save a new trail (Create)
  app.route('/trails')
    .get(trails.list)
    .post(trails.create);

  // show the add form
  // NOTE: this must come BEFORE /trails/:id or "add" would be treated as an id
  app.get('/trails/add', trails.renderAdd);

  // show the edit form
  app.get('/trails/:id/edit', trails.renderEdit);

  // show the delete confirmation page
  app.get('/trails/:id/delete', trails.renderDelete);

  // one trail: view (Read), update (Update), delete (Delete)
  app.route('/trails/:id')
    .get(trails.read)
    .put(trails.update)
    .delete(trails.delete);
};