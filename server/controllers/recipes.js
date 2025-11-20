const express = require("express");
const router = express.Router();

const Recipe = require("../models/recipe");

// Get all recipes
// If a search prompt is present (e.g. "/api/v1/recipes?search=burger"), then return all recipes with "burger" keyword
// in the title. If there is no search prompt, then return all documents.
router.get("/api/v1/recipes", async function(req, res, next) {
    try {
        // Query parameters are key-value pairs that the part that comes after the "?" symbol in the URL,
        // and they are separated by the "&" symbol.
        const searchPrompt = req.query.search || "";

        if (searchPrompt) {
            // Use regex to find all the recipe titles that CONTAINS the search prompt
            // $options: "i" means the search should be case-insensitive
            const searchQuery = { recipeTitle: { $regex: searchPrompt, $options: "i" } };
            const searchResult = await Recipe.find(searchQuery);
            return res.status(200).json({recipes : searchResult});
        } else {
            const recipes = await Recipe.find();
            return res.status(200).json({recipes : recipes});
        }
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Get specific recipe by ID
router.get("/api/v1/recipes/:recipeId", async function(req, res, next) {
    const recipeId = req.params.recipeId;
    if (isNaN(recipeId)) {
        // HTTP status code: 400 Malformed request syntax
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        const recipe = await Recipe.findOne({_recipeId : recipeId}).exec();
        if (!recipe) {
            return res.status(404).json({error : "No recipe found with that ID!"})
        }

        return res.status(200).json({message : "Recipe found successfully!", recipe : recipe});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Post new recipe
router.post("/api/v1/recipes", async function(req, res, next) {
    try {
        const recipeTitle = req.body.recipeTitle;
        const ingredients = req.body.ingredients;
        const instructions = req.body.instructions;
        const duration = req.body.duration;
        const author = req.body.author;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!recipeTitle) {
            return res.status(400).json({error : "Missing the title of the recipe!"});
        }
    
        if (!ingredients) {
            return res.status(400).json({error : "Missing list of ingredients!"});
        }

        if (!instructions) {
            return res.status(400).json({error : "Missing recipe instructions!"});
        }

        if (duration != undefined && isNaN(duration)){
            return res.status(400).json({error : "Duration must be a number representing minutes!"})
        }

        if (!author) {
            return res.status(400).json({error : "Missing the author of the recipe!"});
        }

        if (!flavorProfiles) {
            return res.status(400).json({error : "Missing the flavor tags of the recipe!"});
        }

        if (!textures) {
            return res.status(400).json({error : "Missing the texture tags of the recipe!"});
        }

        const newRecipe = new Recipe({
            "recipeTitle" : recipeTitle,
            "ingredients" : ingredients,
            "instructions" : instructions,
            "duration" : duration,
            "difficulty" : req.body.difficulty,
            "author" : author,
            "flavorProfiles" : flavorProfiles,
            "textures" : textures
        }); 
        await newRecipe.save()

        // HTTP status code: 201 Created
        return res.status(201).json({message : "Recipe created successfully!", recipe : newRecipe});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Put recipe by ID (replace everything)
router.put("/api/v1/recipes/:recipeId", async function(req, res, next){
    const recipeId = req.params.recipeId;
    if (isNaN(recipeId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        const recipeTitle = req.body.recipeTitle;
        const ingredients = req.body.ingredients;
        const instructions = req.body.instructions;
        const duration = req.body.duration;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!recipeTitle) {
            return res.status(400).json({error : "Missing the title of the recipe!"});
        }
    
        if (!ingredients) {
            return res.status(400).json({error : "Missing list of ingredients!"});
        }

        if (!instructions) {
            return res.status(400).json({error : "Missing recipe instructions!"});
        }

        if (duration != undefined && isNaN(duration)){
            return res.status(400).json({error : "Duration must be a number representing minutes!"})
        }

        if (!flavorProfiles) {
            return res.status(400).json({error : "Missing the flavor tags of the recipe!"});
        }

        if (!textures) {
            return res.status(400).json({error : "Missing the texture tags of the recipe!"});
        }

        const updatedRecipe = await Recipe.findOne({_recipeId : recipeId}).exec();
        if (!updatedRecipe) {
            return res.status(404).json({error: "No recipe found with that ID!"})
        }

        updatedRecipe.recipeTitle = recipeTitle;
        updatedRecipe.ingredients = ingredients;
        updatedRecipe.instructions = instructions;
        updatedRecipe.duration = duration;
        updatedRecipe.difficulty = req.body.difficulty;
        updatedRecipe.flavorProfiles = flavorProfiles;
        updatedRecipe.textures = textures;

        await updatedRecipe.save();
        return res.status(200).json({message : "Recipe updated successfully!", recipe : updatedRecipe});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Patch recipe by ID (replace only selected parts)
router.patch("/api/v1/recipes/:recipeId", async function(req, res, next){
    const recipeId = req.params.recipeId;
    if (isNaN(recipeId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        const updatedRecipe = await Recipe.findOne({_recipeId : recipeId}).exec();
        const recipeTitle = req.body.recipeTitle;
        const ingredients = req.body.ingredients;
        const instructions = req.body.instructions;
        const duration = req.body.duration;
        const difficulty = req.body.difficulty;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!updatedRecipe) {
            return res.status(404).json({error: "No recipe found with that ID!"})
        }

        if (!recipeTitle && !ingredients && !instructions && !duration && !difficulty && !flavorProfiles && !textures) {
            return res.status(400).json({error : "No data provided!"});
        }

        if (duration != undefined && isNaN(duration)){
            return res.status(400).json({error : "Duration must be a number representing minutes!"})
        }

        updatedRecipe.recipeTitle = (recipeTitle|| updatedRecipe.recipeTitle);
        updatedRecipe.ingredients = (ingredients || updatedRecipe.ingredients);
        updatedRecipe.instructions = (instructions || updatedRecipe.instructions);
        updatedRecipe.duration = (duration || updatedRecipe.duration);
        updatedRecipe.difficulty = (difficulty || updatedRecipe.difficulty);
        updatedRecipe.flavorProfiles = (flavorProfiles || updatedRecipe.flavorProfiles);
        updatedRecipe.textures = (textures || updatedRecipe.textures);

        await updatedRecipe.save();
        return res.status(200).json({message : "Recipe updated successfully!", recipe : updatedRecipe});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Delete all recipes
router.delete("/api/v1/recipes", async function (req, res, next) {
    try {
        await Recipe.deleteMany();
        return res.status(200).json({message : "Collection deleted!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

// Delete specific recipe by ID
router.delete("/api/v1/recipes/:recipeId", async function (req, res, next) {
    const recipeId = req.params.recipeId;
    if (isNaN(recipeId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }

    try {
        const deletedRecipe = await Recipe.findOne({_recipeId : recipeId}).exec();
        if (!deletedRecipe) {
            return res.status(404).json({error: "No recipe found with that ID!"})
        }

        await Recipe.deleteOne({_recipeId : recipeId}).exec();
        return res.status(200).json({message : "Recipe deleted successfully!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

module.exports = router;