var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var recipeSchema = new Schema({
    "_recipeId" : Schema.ObjectId,
    "recipeTitle" : String,
    "ingredients" : [String],
    "instructions" : String,
    "duration" : Number,
    "difficulty" : String,
    "author" : {type: Schema.ObjectId, ref: 'User'},
    "flavorProfile" : {type: Schema.ObjectId, ref: 'Flavor'},
    "texture" : {type: Schema.ObjectId, ref: 'Texture'}
});

module.exports = mongoose.model("Recipe", recipeSchema);