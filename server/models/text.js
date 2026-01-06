const mongoose = require("mongoose");
const AutoIncrement = require('mongoose-sequence')(mongoose);
const Schema = mongoose.Schema;

const textSchema = new Schema({
    "_textId" : {type: Number},
    "textTitle" : {type: String, required: true},
    "textBody" : {type: String, required: true},
    "textLength" : {type: Number},
    "releaseDate" : {type: Date, default: Date.now()},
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
// When a new Recipe gets created the field "_textId" gets referenced and a field called "seq" gets incremented by 1.
// This seq field has the value that "_textId" receives.
textSchema.plugin(AutoIncrement, { inc_field: "_textId" });
module.exports = mongoose.model("Text", textSchema);
