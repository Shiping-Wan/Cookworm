var mongoose = require("mongoose");
const AutoIncrement = require('mongoose-sequence')(mongoose);
var Schema = mongoose.Schema;

var recipeSchema = new Schema({
    "_recipeId" : {type: Number},
    "recipeTitle" : {type: String, required: true},
    "ingredients" : [{type: String, required: true}],
    "instructions" : {type: String, required: true},
    "duration" : {type: Number},
    "difficulty" : {type: String},
    "author" : {type: String, required: true, ref: 'User'},
    "flavorProfiles" : [{type: String, required: true, ref: 'Flavor'}],
    "textures" : [{type: String, required: true, ref: 'Texture'}]
});

recipeSchema.plugin(AutoIncrement, { inc_field: '_recipeId' });
module.exports = mongoose.model("Recipe", recipeSchema);