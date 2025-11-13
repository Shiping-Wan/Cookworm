var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var textSchema = new Schema({
    "_textId" : Schema.ObjectId,
    "textTitle" : String,
    "textBody" : String,
    "textLength" : Number,
    "releaseDate" : Date,
    "author" : {type: Schema.ObjectId, ref: 'User'},
    "flavorProfile" : {type: Schema.ObjectId, ref: 'Flavor'},
    "texture" : {type: Schema.ObjectId, ref: 'Texture'}
});

module.exports = mongoose.model("Text", textSchema);