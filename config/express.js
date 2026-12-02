/*
 * config/express.js
 * Creates and configures the Express app (middleware, views, routes, static files).
 * Based on the config/express.js example from the class slides.
 */

const express = require('express');
const morgan = require('morgan');
const methodOverride = require('method-override');

module.exports = function () {
  const app = express();

  // log requests in the console while developing
  if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
  }

  // read form data into req.body
  // (express.urlencoded is the built-in version of bodyParser from the slides)
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  // HTML forms only support GET and POST, so method-override lets a form
  // send ?_method=PUT or ?_method=DELETE for update and delete
  app.use(methodOverride('_method'));

  // EJS views live in app/views
  app.set('views', './app/views');
  app.set('view engine', 'ejs');

  // static files (css, images)
  app.use(express.static('./public'));

  // routes
  require('../app/routes/index.server.routes.js')(app);
  require('../app/routes/trails.server.routes.js')(app);

  // 404 page for any route that does not exist
  app.use((req, res) => {
    res.status(404).render('error', {
      title: 'Page Not Found',
      page: '',
      message: 'Sorry, we could not find that page.'
    });
  });

  // general error handler (for errors passed with next(err))
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      page: '',
      message: 'Something went wrong. Please try again.'
    });
  });

  return app;
};