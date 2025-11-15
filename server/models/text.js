var mongoose = require("mongoose");
const AutoIncrement = require('mongoose-sequence')(mongoose);
var Schema = mongoose.Schema;

var textSchema = new Schema({
    "_textId" : {type: Number},
    "textTitle" : { type: String, required: true},
    "textBody" : {type: String, required: true},
    "textLength" : {type: Number},
    "releaseDate" : {type: Date, default: Date.now()},
    "author" : {type: String, required: true, ref: 'User'},
    "flavorProfiles" : [{type: String, required: true, ref: 'Flavor'}],
    "textures" : [{type: String, required: true, ref: 'Texture'}]
});

textSchema.plugin(AutoIncrement, { inc_field: '_textId' });
module.exports = mongoose.model("Text", textSchema);