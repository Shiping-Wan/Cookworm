require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/user");
const Text = require("../models/text");
const Recipe = require("../models/recipe");
const Flavor = require("../models/flavor");
const Texture = require("../models/texture");
const Favorite = require("../models/favorite");
const Vote = require("../models/vote");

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

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFromArray(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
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
        Vote.deleteMany({}),
    ]);
    console.log("Database cleaned up");
}


async function seedFlavorsAndTextures() {
    try {
        await Flavor.insertMany(FLAVORS.map(flavor => ({ flavor })));
        await Texture.insertMany(TEXTURES.map(texture => ({ texture })));

        console.log("Flavors and Textures seeded");
    } catch (error) {
        console.error("Error seeding flavors and textures:" + error);
    }
}


async function seedUsers() {
    try {
        const users = [];

        for (let i = 0; i < 49; i++) {
            const hashed = await bcrypt.hash(`test-user${i}`, SALT_ROUNDS);

            users.push({
                email: `user${i}@test.com`,
                password: hashed,
                username: `user${i}`
            });
        }

        // An admin user
        const hashed = await bcrypt.hash(`test-user49`, SALT_ROUNDS);
        users.push({
            email: `user49@test.com`,
            password: hashed,
            username: `user49`,
            admin: true
        });

        
        const userCollections = await User.insertMany(users);
        console.log("Users seeded");
        return userCollections;
    } catch (error) {
        console.error("Error seeding users:" + error);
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
        console.error("Error seeding texts and recipes:" + error);
    }
}

async function seedFavorites(users) {
    try {
        const texts = await Text.find().select("_textId textTitle");
        const recipes = await Recipe.find().select("_recipeId recipeTitle");

        for (let i = 0; i < users.length; i++) {
            const user = users[i];

            // Random number of lists per user (ranging from 0 to 3)
            const listCount = randomInt(0, 3);

            for (let j = 1; j <= listCount; j++) {
                const items = [];
                const usedItems = new Set();

                // Random number of items per list (ranging from 0 to 5)
                const itemCount = randomInt(0, 5);

                let attempts = 0;
                while (items.length < itemCount && attempts < 10) {
                    attempts++;

                    const isText = Math.random() < 0.5;

                    if (isText && texts.length) {
                        const text = randomFromArray(texts);
                        const key = `text-${text._textId}`;

                        if (usedItems.has(key)) {
                            continue;
                        }

                        usedItems.add(key);
                        items.push({
                            contentType: "text",
                            contentID: text._textId,
                            contentTitle: text.textTitle
                        });
                    }
                    else if (recipes.length) {
                        const recipe = randomFromArray(recipes);
                        const key = `recipe-${recipe._recipeId}`;

                        if (usedItems.has(key)) {
                            continue;
                        }

                        usedItems.add(key);
                        items.push({
                            contentType: "recipe",
                            contentID: recipe._recipeId,
                            contentTitle: recipe.recipeTitle
                        });
                    }
                }

                const favoriteList = new Favorite({
                    user: user._id,
                    listName: `User ${i} List ${j}`,
                    items: items
                });

                await favoriteList.save();
            }
        }

        console.log("Favorites seeded");
    } catch (error) {
        console.error("Error seeding favorites:", error);
    }
}


async function seed() {
    try {
        await connectDB();
        await clearDatabase();

        await seedFlavorsAndTextures();
        const users = await seedUsers();

        await seedTextsAndRecipes(users);
        await seedFavorites(users);

        console.log("----------DATABASE SEEDED-----------");
        process.exit();
    } catch (error) {
        console.error("Seeding error: ", error);
        process.exit(1);
    }
}

seed();
