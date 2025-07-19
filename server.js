require("dotenv").config();
const exp = require("express");
const app = exp();
app.use(exp.json());
const cors = require("cors");
app.use(cors());
const morgan = require("morgan");
app.use(morgan("dev"));
// Import your user API router
const userApi = require("./api/userapi");
const vueApi = require("./api/vue");
const reactApi = require("./api/react");
const angularApi = require("./api/angular");
const { MongoClient } = require("mongodb");
app.use("/userapi", userApi);
app.use("/vue", vueApi);
app.use("/react", reactApi);
app.use("/angular", angularApi);
app.listen(3500, () => console.log("Web Server is running on port 3500"));

MongoClient.connect('mongodb://localhost:27017')
.then(dbref => {
    const db = dbref.db("Corce");
    const userCollection = db.collection("user");
    const corcereg= db.collection("corcereg");
    console.log("Database connected successfully");
    app.set("userCollection", userCollection);
    app.set("corcereg", corcereg);
})


.catch(err => console.log("database", err));

const invalidpath = (request, response, next) => {
    response.status(404).send({ message: "Invalid path" });
};
app.use(invalidpath);

const errorhandler = (error, request, response, next) => {
    response.send({ message: error.message });
};
app.use(errorhandler);