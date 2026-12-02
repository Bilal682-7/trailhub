/*
 * app/models/trail.server.model.js
 * Mongoose schema and model for a hiking trail.
 * Each trail is saved as one document in the "trails" collection.
 * Schema/model pattern from the class slides (user.server.model.js).
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TrailSchema = new Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  // only allow these three difficulty levels
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Hard'], default: 'Easy' },
  lengthKm: { type: Number, min: 0 },
  description: { type: String, trim: true },
  // optional picture link, a default image is shown if this is empty
  imageUrl: { type: String, trim: true },
  dogFriendly: { type: Boolean, default: false }
}, {
  // adds createdAt and updatedAt automatically
  timestamps: true
});

mongoose.model('Trail', TrailSchema);