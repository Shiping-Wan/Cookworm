var mongoose = require("mongoose");
const AutoIncrement = require('mongoose-sequence')(mongoose);
var Schema = mongoose.Schema;

var textSchema = new Schema({
    "_textId" : Number,
    "textTitle" : String,
    "textBody" : String,
    "textLength" : Number,
    "releaseDate" : Date,
    "author" : {type: Schema.ObjectId, ref: 'User'},
    "flavorProfile" : {type: Schema.ObjectId, ref: 'Flavor'},
    "texture" : {type: Schema.ObjectId, ref: 'Texture'}
});

textSchema.plugin(AutoIncrement, { inc_field: '_textId' });
module.exports = mongoose.model("Text", textSchema);