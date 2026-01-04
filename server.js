const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/recipeApp";
const SECRET_KEY = process.env.SECRET_KEY || "your_secret_key";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Schemas and Models
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Recipe" }],
});

const User = mongoose.model("User", userSchema);

const recipeSchema = new mongoose.Schema({
  strMeal: { type: String, required: true },
  strMealThumb: { type: String, required: true },
  strCategory: { type: String },
  strArea: { type: String },
  strIngredients: [String],
  strInstructions: { type: String },
  ratings: [{ rating: Number }],
 
  idMeal: { type: String, unique: true }, // Store idMeal as a string
});

const Recipe = mongoose.model("Recipe", recipeSchema);

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Serve static pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "getstarted.html"));
});

app.get("/foodrecipe", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "API", "index.html"));
});

// User Signup
app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ error: "Failed to register user" });
  }
});

// User Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Add to Favorites (No Login Required)
// Add Recipe to Favorites
app.post("/addFavorite", async (req, res) => {
  const { recipe } = req.body;

  try {
    // Check if the recipe already exists in the database
    console.log(recipe);
    let existingRecipe = await Recipe.findOne({ idMeal: recipe.idMeal });

    if (!existingRecipe) {
      // If the recipe does not exist, create a new one and save it
      existingRecipe = new Recipe({
        ...recipe,
        favorites: true, // Ensure idMeal is stored as a string
      });
      await existingRecipe.save();
    }

    // Find the user by email (this is coming from the frontend)
    // let user = await User.findOne({ email: recipe.userEmail });
    // if (!user) {
    //   // If the user is not found, send an error
    //   return res.status(404).json({ error: "User not found" });
    // }

    // Add the recipe to the user's favorites list
    // user.favorites.push(existingRecipe._id);
    // await user.save();

    // Return a success message
    res.status(200).json({ message: "Recipe added to favorites" });
  } catch (error) {
    // Log any errors and send a failure response
    console.error("Error adding to favorites:", error);
    res.status(500).json({ error: "Failed to add recipe to favorites" });
  }
});

// Add Rating (No Login Required)
app.post("/addRating", async (req, res) => {
  const { recipeId, rating } = req.body;

  try {
    // Find the recipe by its idMeal (recipeId)
    const recipe = await Recipe.findOne({ idMeal: recipeId });
    if (!recipe) {
      // If the recipe is not found, send an error
      return res.status(404).json({ error: "Recipe not found" });
    }

    // Add the new rating to the recipe
    recipe.ratings.push({ rating });
    await recipe.save();

    // Return a success message
    res.status(200).json({ message: "Rating added successfully" });
  } catch (error) {
    // Log any errors and send a failure response
    console.error("Error adding rating:", error);
    res.status(500).json({ error: "Failed to add rating" });
  }
});


// Fetch Favorite Recipes (User must be logged in)
app.get("/favorites", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    const user = await User.findById(decoded.id).populate("favorites");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.status(200).json(user.favorites);
  } catch (error) {
    console.error("Error fetching favorites:", error);
    res.status(500).json({ error: "Failed to fetch favorite recipes" });
  }
});

// Serve static assets (public directory)
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
