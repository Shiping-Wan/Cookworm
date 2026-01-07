require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const path = require("path");
const cors = require("cors");
const history = require("connect-history-api-fallback");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

const textsController = require("./controllers/texts")
const recipesController = require("./controllers/recipes")
const authController = require('./controllers/auth');
const likesController = require("./controllers/likes");
const flavorsController = require("./controllers/flavors");
const texturesController = require("./controllers/textures");
const recommendationsController = require("./controllers/recommendations");
const searchController = require("./controllers/search");
const favoritesController = require("./controllers/favorites");
const votesController = require("./controllers/votes");

// Variables
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/CookwormDB";
const port = process.env.PORT || 3000;
const secret = process.env.SESSION_SECRET;
const MAX_AGE = 1000 * 60 * 60;  // For future to add in cookies: in milliseconds => 1 hour long

// Connect to MongoDB
mongoose.connect(mongoURI).catch(function(err) {
    console.error(`Failed to connect to MongoDB with URI: ${mongoURI}`);
    console.error(err.stack);
    process.exit(1);
}).then(function() {
    console.log(`Connected to MongoDB with URI: ${mongoURI}`); // mistake when forward porting
});

// Create Express app
const app = express();

// Enable cross-origin resource sharing for frontend must be registered before api
app.use(cors({
    origin: 'http://localhost:3000',
    // Accepts cookies send from frontend
    credentials: true
}))

// Set up express session
app.use(session({
    secret : secret || "super_secret_key_alternative",
    store : MongoStore.create({
        mongoUrl : process.env.MONGODB_URI || "mongodb://localhost:27017/CookwormDB",
        ttl: 14 * 24 * 60 * 60 // = 14 days. Default
    }),
    resave : false, // Ensures the session is not saved back to the session store (even when the session was never modified during the request)
    saveUninitialized : false, // Ensures that an “uninitialized” (= new but not modified (= empty)) session is not saved
    cookie : {
        httpOnly : true,
        secure : false,
        sameSite : 'lax'
    }
}));

// Parse requests of content-type "application/json"
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// HTTP request logger
app.use(morgan("dev"));

// Import routes
app.get("/api", function(req, res) {
    res.json({message : "Hello!"});
});

app.use(textsController);
app.use(recipesController);
app.use(flavorsController);
app.use(texturesController);
app.use(authController);
app.use(likesController);
app.use(recommendationsController);
app.use(searchController);
app.use(favoritesController);
app.use(votesController);

// Catch all non-error handler for api (i.e., 404 Not Found)
app.use("/api/*", function (req, res) {
    res.status(404).json({message : "Not Found"});
});

// Configuration for serving frontend in production mode
// Support Vue.js HTML 5 history mode
app.use(history());
// Serve static assets
const root = path.normalize(__dirname + "/..");
const client = path.join(root, "client", "dist");
app.use(express.static(client));

// Error handler (i.e., when exception is thrown) must be registered last
const env = app.get("env");
// eslint-disable-next-line no-unused-vars
app.use(function(err, req, res, next) {
    console.error(err.stack);
    const err_res = {
        message : err.message,
        error : {}
    };
    if (env === "development") {
        // Return sensitive stack trace only in dev mode
        err_res["error"] = err.stack;
    }
    res.status(err.status || 500);
    res.json(err_res);
});

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        credentials: true
    }
});

app.set("io", io);

io.on("connection", socket => {
    socket.on("join-content", contentId => {
        socket.join(contentId);
    });
});

server.listen(port, function(err) {
    if (err) throw err;
    console.log(`Express server listening on port ${port}, in ${env} mode`);
    console.log(`Backend: http://localhost:${port}/api/`);
    console.log(`Frontend (production): http://localhost:${port}/`);
});

module.exports = app;