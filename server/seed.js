require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("./models/User");
const Text = require("./models/Text");
const Recipe = require("./models/Recipe");
const Flavor = require("./models/Flavor");
const Texture = require("./models/Texture");
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/CookwormDB";
const SALT_ROUNDS = 10;

// Pre-defined flavors and textures
const FLAVORS = ["salty", "sweet", "spicy", "sour", "savory", "bitter"];
const TEXTURES = ["creamy", "crunchy", "fatty", "fluid", "chewy", "aerated"];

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
        Texture.deleteMany({})
    ]);
    console.log("Database cleaned up");
}


async function seedFlavorsAndTextures() {
    try {
        const flavorCollections = await Flavor.insertMany(
            FLAVORS.map(flavor => ({ flavor }))
        );

        const textureCollections = await Texture.insertMany(
            TEXTURES.map(texture => ({ texture }))
        );

        console.log("Flavors and Textures seeded");
        return { flavorCollections, textureCollections };
    } catch (error) {
        console.error(error);
    }
}


async function seedUsers() {
    try {
        const users = [];

        for (let i = 1; i <= 50; i++) {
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


async function seedTextsAndRecipes(users, flavorCollections, textureCollections) {
    try {
        for (let i = 1; i <= 50; i++) {
            const author = users[i % users.length]._id;

            // Select 2 flavors & textures
            const selectedFlavors = [
                flavorCollections[i % flavorCollections.length]._id,
                flavorCollections[(i + 1) % flavorCollections.length]._id
            ];

            const selectedTextures = [
                textureCollections[i % textureCollections.length]._id,
                textureCollections[(i + 3) % textureCollections.length]._id
            ];

            // Generate sample texts
            const newText = new Text({
                textTitle: `Sample Text ${i}`,
                textBody: `This is the body of test text number ${i}. It shares flavors and textures with its recipe.`,
                textLength: 120 + i,
                author,
                flavorProfiles: selectedFlavors,
                textures: selectedTextures
            });
            await newText.save()

            // Generate sample recipes
            const newRecipe = new Recipe({
                recipeTitle: `Sample Recipe ${i}`,
                ingredients: ["salt", "water", "flour"],
                instructions: `Step 1: Mix.\nStep 2: Cook.\nStep 3: Serve.`,
                duration: 30 + i,
                difficulty: "medium",
                author,
                flavorProfiles: selectedFlavors,
                textures: selectedTextures
            });
            await newRecipe.save()
        }

        console.log("50 Texts & 50 Recipes seeded");
    } catch (error) {
        console.error(error)
    }
}


async function seed() {
    try {
        await connectDB();
        await clearDatabase();

        const { flavorCollections, textureCollections } = await seedFlavorsAndTextures();
        const users = await seedUsers();

        await seedTextsAndRecipes(users, flavorCollections, textureCollections);

        console.log("----------DATABASE SEEDED-----------");
        process.exit();
    } catch (error) {
        console.error("Seeding error: ", error);
        process.exit(1);
    }
}

seed();
