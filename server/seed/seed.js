require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/user");
const Text = require("../models/text");
const Recipe = require("../models/recipe");
const Flavor = require("../models/flavor");
const Texture = require("../models/texture");
const Favorite = require("../models/favorite");

const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/CookwormDB";
const SALT_ROUNDS = 10;

// Pre-defined flavors and textures
const FLAVORS = ["salty", "sweet", "spicy", "sour", "savory", "bitter"];
const TEXTURES = ["creamy", "crunchy", "fatty", "fluid", "chewy", "aerated"];
let TEXTS = require("./texts.json");
let RECIPES = require("./recipes.json");

// Check if TEXTS/RECIPES have been wrapped inside another array. If yes, then unwrap it.
if (Array.isArray(TEXTS) && TEXTS.length === 1 && Array.isArray(TEXTS[0])) {
    TEXTS = TEXTS[0];
}

if (Array.isArray(RECIPES) && RECIPES.length === 1 && Array.isArray(RECIPES[0])) {
    RECIPES = RECIPES[0];
}

async function connectDB() {
    await mongoose.connect(mongoURI);
    console.log("MongoDB successfully connected");
}

// Clear all collections
async function clearDatabase() {
    await Promise.all([
        User.deleteMany({}),
        Text.deleteMany({}),
        Recipe.deleteMany({}),
        Flavor.deleteMany({}),
        Texture.deleteMany({}),
        Favorite.deleteMany({}),
    ]);
    console.log("Database cleaned up");
}


async function seedFlavorsAndTextures() {
    try {
        await Flavor.insertMany(FLAVORS.map(flavor => ({ flavor })));
        await Texture.insertMany(TEXTURES.map(texture => ({ texture })));

        console.log("Flavors and Textures seeded");
    } catch (error) {
        console.error(error);
    }
}


async function seedUsers() {
    try {
        const users = [];

        for (let i = 0; i < 50; i++) {
            const hashed = await bcrypt.hash(`password-user${i}`, SALT_ROUNDS);

            users.push({
                email: `user${i}@test.com`,
                password: hashed,
                username: `user${i}`
            });
        }

        const userCollections = await User.insertMany(users);
        console.log("Users seeded");
        return userCollections;
    } catch (error) {
        console.error(error);
    }
}

async function tagsToIds(collection, fieldName, namesArray) {
    if (!namesArray.length) {
        return [];
    }

    // ["sour", "sweet"] --> [{_id: aaa111}, {_id: bbb222}]
    const objectIDs = await collection.find({[fieldName]: { $in: namesArray }}).select("_id");

    // [{_id: aaa111}, {_id: bbb222}] --> [aaa111, bbb222]
    return objectIDs.map(docs => docs._id);
}


async function seedTextsAndRecipes(users) {
    try {
        for (let i = 0; i < 50; i++) {
            const author = users[i % users.length]._id;

            const textFlavorIds = await tagsToIds(
                Flavor,
                "flavor",
                TEXTS[i].flavorProfiles || []
            );

            const textTextureIds = await tagsToIds(
                Texture,
                "texture",
                TEXTS[i].textures || []
            );

            const newText = new Text({
                textTitle: TEXTS[i].textTitle,
                textBody: TEXTS[i].textBody,
                textLength: TEXTS[i].textBody.split(" ").length,
                author,
                flavorProfiles: textFlavorIds,
                textures: textTextureIds
            });

            await newText.save();

            const recipeFlavorIds = await tagsToIds(
                Flavor,
                "flavor",
                RECIPES[i].flavorProfiles || []
            );

            const recipeTextureIds = await tagsToIds(
                Texture,
                "texture",
                RECIPES[i].textures || []
            );

            const newRecipe = new Recipe({
                recipeTitle: RECIPES[i].recipeTitle,
                ingredients: RECIPES[i].ingredients,
                instructions: RECIPES[i].instructions,
                duration: RECIPES[i].duration || null,
                difficulty: RECIPES[i].difficulty || null,
                author,
                flavorProfiles: recipeFlavorIds,
                textures: recipeTextureIds
            });

            await newRecipe.save();
        }

        console.log("Texts & Recipes seeded");
    } catch (error) {
        console.error(error);
    }
}


async function seed() {
    try {
        await connectDB();
        await clearDatabase();

        await seedFlavorsAndTextures();
        const users = await seedUsers();

        await seedTextsAndRecipes(users);

        console.log("----------DATABASE SEEDED-----------");
        process.exit();
    } catch (error) {
        console.error("Seeding error: ", error);
        process.exit(1);
    }
}

seed();
