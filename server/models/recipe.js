const mongoose = require("mongoose");
const AutoIncrement = require('mongoose-sequence')(mongoose);
const Schema = mongoose.Schema;

const recipeSchema = new Schema({
    "_recipeId" : {type: Number},
    "recipeTitle" : {type: String, required: true},
    "ingredients" : [{type: String, required: true}],
    "instructions" : {type: String, required: true},
    "duration" : {type: Number},
    "difficulty" : {type: String},
    "author" : {type: Schema.Types.ObjectId, immutable: true, required: true, ref: "User"},
    "likedBy" : [{type: Schema.Types.ObjectId, ref: "User"}],
    "flavorProfiles" : [{type: Schema.Types.ObjectId, required: true, ref: "Flavor"}],
    "textures" : [{type: Schema.Types.ObjectId, required: true, ref: "Texture"}],
    "voteStats": {
        "flavors": {type: Map, of: Number, default: {}},
        "textures": {type: Map, of: Number, default: {}},
        "totalVotes": {type: Number, default: 0}
    }
});

// The plugin creates a new collection called counters, which keeps track of all the auto incrementing IDs we create.
// When a new Recipe gets created the field "_recipeId" gets referenced and a field called "seq" gets incremented by 1.
// This seq field has the value that "_recipeId" receives.
recipeSchema.plugin(AutoIncrement, { inc_field: "_recipeId" });
module.exports = mongoose.model("Recipe", recipeSchema);