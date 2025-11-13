var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var textSchema = new Schema({
    "_textId" : Schema.ObjectId,
    "textTitle" : String,
    "textBody" : String,
    "textLength" : Number,
    "releaseDate" : Date,
    "author" : {type: Schema.ObjectId, ref: 'User'}
});

module.exports = mongoose.model("Text", textSchema);