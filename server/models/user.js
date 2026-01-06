const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MAX_LENGTH = 20;
const MIN_LENGTH = 8;

const userSchema = new Schema({
  "email" : {type: String, required: true, unique: true, immutable: true, lowercase: true, trim: true},
  "password": {type: String, required: true, minLength: MIN_LENGTH},
  "username": {type: String, required: true, maxLength: MAX_LENGTH},
  "admin": {type: Boolean, default: false},
});

module.exports = mongoose.model("User", userSchema);
