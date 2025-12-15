const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);
const Schema = mongoose.Schema;

const favoriteSchema = new Schema({
    "_listId" : {type: Number},
    "listName" : {type: String, required: true},
    "user" : {type: Schema.Types.ObjectId, ref: "User", required: true,  immutable: true},
    "items" : [{
        "contentType" : {type: String, enum: ["recipe", "text"], required: true},
        // _textId or _recipeId
        "contentID" : {type: Number, required: true}
    }]
});

// The index makes sure the (user, listName) combination will always be unique.
favoriteSchema.index({user: 1, listName: 1}, {unique: true});

// The index makes sure the (contentType, contentID) combination in a certain list will always be unique.
favoriteSchema.index(
    { _listId: 1, "items.contentType": 1, "items.contentID": 1 },
    { unique: true }
);

// Auto-increment ID
favoriteSchema.plugin(AutoIncrement, {inc_field: "_listId"});
module.exports = mongoose.model("Favorite", favoriteSchema);
