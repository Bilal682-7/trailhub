/*
 * app/controllers/trails.server.controller.js
 * All the CRUD logic for trails (Create, Read, Update, Delete).
 * Follows the users.server.controller.js pattern from the slides, but uses
 * async/await because Mongoose 7+ no longer supports callbacks in find()/save().
 */

const Trail = require('mongoose').model('Trail');

// helper: turn the form fields into a trail object
// (an unchecked checkbox is missing from req.body, so dogFriendly becomes false)
function getTrailFromForm(body) {
  return {
    name: body.name,
    location: body.location,
    difficulty: body.difficulty,
    lengthKm: body.lengthKm ? Number(body.lengthKm) : undefined,
    description: body.description,
    imageUrl: body.imageUrl,
    dogFriendly: body.dogFriendly === 'on'
  };
}

// READ - GET /trails  -> list every document in the trails collection
exports.list = async function (req, res, next) {
  try {
    const trails = await Trail.find({}).sort({ name: 1 });
    res.render('trails/list', {
      title: 'Trail Directory',
      page: 'trails',
      trails: trails,
      // success message after add / update / delete (sent in the URL)
      message: req.query.message || ''
    });
  } catch (err) {
    return next(err);
  }
};

// READ - GET /trails/:id  -> show one trail
exports.read = async function (req, res, next) {
  try {
    const trail = await Trail.findById(req.params.id);
    if (!trail) return res.redirect('/trails');
    res.render('trails/details', { title: trail.name, page: 'trails', trail: trail });
  } catch (err) {
    // an invalid id just goes back to the list
    return res.redirect('/trails');
  }
};

// CREATE - GET /trails/add  -> show the empty form
exports.renderAdd = function (req, res) {
  res.render('trails/form', {
    title: 'Add a Trail',
    page: 'add',
    trail: {},
    action: '/trails',
    error: ''
  });
};

// CREATE - POST /trails  -> save the new trail
exports.create = async function (req, res, next) {
  const trail = new Trail(getTrailFromForm(req.body));
  try {
    await trail.save();
    res.redirect('/trails?message=' + encodeURIComponent('"' + trail.name + '" was added.'));
  } catch (err) {
    // show the form again with what the user typed plus an error
    res.render('trails/form', {
      title: 'Add a Trail',
      page: 'add',
      trail: trail,
      action: '/trails',
      error: 'Please fill in the trail name and location.'
    });
  }
};

// UPDATE - GET /trails/:id/edit  -> show the form filled in with the trail
exports.renderEdit = async function (req, res, next) {
  try {
    const trail = await Trail.findById(req.params.id);
    if (!trail) return res.redirect('/trails');
    res.render('trails/form', {
      title: 'Edit Trail',
      page: 'trails',
      trail: trail,
      action: '/trails/' + trail._id + '?_method=PUT',
      error: ''
    });
  } catch (err) {
    return res.redirect('/trails');
  }
};

// UPDATE - PUT /trails/:id  -> save the changes
exports.update = async function (req, res, next) {
  try {
    // runValidators makes sure the schema rules still apply on update
    const trail = await Trail.findByIdAndUpdate(
      req.params.id,
      getTrailFromForm(req.body),
      { new: true, runValidators: true }
    );
    if (!trail) return res.redirect('/trails');
    res.redirect('/trails?message=' + encodeURIComponent('"' + trail.name + '" was updated.'));
  } catch (err) {
    res.render('trails/form', {
      title: 'Edit Trail',
      page: 'trails',
      trail: Object.assign({ _id: req.params.id }, req.body),
      action: '/trails/' + req.params.id + '?_method=PUT',
      error: 'Please fill in the trail name and location.'
    });
  }
};

// DELETE - GET /trails/:id/delete  -> confirmation page ("Are you sure?")
exports.renderDelete = async function (req, res, next) {
  try {
    const trail = await Trail.findById(req.params.id);
    if (!trail) return res.redirect('/trails');
    res.render('trails/delete', { title: 'Delete Trail', page: 'trails', trail: trail });
  } catch (err) {
    return res.redirect('/trails');
  }
};

// DELETE - DELETE /trails/:id  -> remove the trail after the user confirmed
exports.delete = async function (req, res, next) {
  try {
    const trail = await Trail.findByIdAndDelete(req.params.id);
    const name = trail ? trail.name : 'The trail';
    res.redirect('/trails?message=' + encodeURIComponent('"' + name + '" was deleted.'));
  } catch (err) {
    return next(err);
  }
};