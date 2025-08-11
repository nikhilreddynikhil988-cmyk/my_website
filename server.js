require("dotenv").config();
const exp = require("express");
const app = exp();
app.use(exp.json());
const cors = require("cors");
app.use(cors());
const morgan = require("morgan");
app.use(morgan("dev"));
// Import your user API router
const userApi = require("./server/userapi");
const vueApi = require("./server/vue");
const reactApi = require("./server/react");
const angularApi = require("./server/angular");
const { MongoClient } = require("mongodb");
app.use("/userapi", userApi);
app.use("/vue", vueApi);
app.use("/react", reactApi);
app.use("/angular", angularApi);
app.listen(3500, () => console.log("Web Server is running on port 3500"));

// ...existing code...

// Use environment variable or fallback to localhost
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017';

MongoClient.connect(mongoUri)
.then(dbref => {
    const db = dbref.db("Corce");
    const userCollection = db.collection("user");
    const corcereg = db.collection("corcereg");
    console.log("Database connected successfully");
    app.set("userCollection", userCollection);
    app.set("corcereg", corcereg);
})
.catch(err => console.log("database", err));

// ...existing code...

const invalidpath = (request, response, next) => {
    response.status(404).send({ message: "Invalid path" });
};
app.use(invalidpath);

const errorhandler = (error, request, response, next) => {
    response.send({ message: error.message });
};
app.use(errorhandler);