const exp = require("express");
const vueApi = exp.Router();
vueApi.use(exp.json());

// Get all users
vueApi.get('/get-users', (request, response) => {
    const corcereg = request.app.get("corcereg");
    corcereg.find().toArray()
        .then(users => {
            if (users.length > 0) {
                response.status(200).send(users);
            } else {
                response.status(404).send({ message: "No users found" });
            }
        })
        .catch(err => {
            console.log("Error in fetching users", err);
            response.status(500).send({ message: "Error in fetching users", error: err.message });
        });
});

// Get user by id
vueApi.get('/get-users/:id', (request, response) => {
    const corcereg = request.app.get("corcereg");
    const userId = Number(request.params.id);
    corcereg.findOne({ id: userId })
        .then(user => {
            if (user) {
                response.status(200).send(user);
            } else {
                response.status(404).send({ message: "User not found" });
            }
        })
        .catch(err => {
            console.log("Error in fetching user", err);
            response.status(500).send({ message: "Error in fetching user", error: err.message });
        });
});

// Create user
vueApi.post("/create-user", async (request, response) => {
    const corcereg = request.app.get("corcereg");
    const newuser = request.body;
    if (!newuser.id || !newuser.name || !newuser.email) {
        return response.status(400).send({ message: "id, name, and email are required" });
    }
    try {
        const existingUser = await corcereg.findOne({
            $or: [{ id: newuser.id }, { email: newuser.email }]
        });
        if (existingUser) {
            return response.status(409).send({ message: "User with this id or email already exists" });
        }
        await corcereg.insertOne(newuser);
        response.status(201).send({ message: "User created successfully" });
    } catch (err) {
        response.status(500).send({ message: "Error in creating user", error: err.message });
    }
});

// Update user
vueApi.put("/update-user", (request, response) => {
    const corcereg = request.app.get("corcereg");
    const modifieduser = request.body;
    corcereg.updateOne({ id: modifieduser.id }, { $set: modifieduser })
        .then(result => {
            if (result.modifiedCount > 0) {
                response.status(200).send({ message: "User updated successfully", data: modifieduser });
            } else {
                response.status(404).send({ message: "User not found" });
            }
        })
        .catch(err => {
            console.log("Error in updating user", err);
            response.status(500).send({ message: "Error in updating user", error: err.message });
        });
});

// Delete user
vueApi.delete("/delete-user/:id", (request, response) => {
    const corcereg = request.app.get("corcereg");
    const userId = Number(request.params.id);
    corcereg.deleteOne({ id: userId })
        .then(result => {
            if (result.deletedCount > 0) {
                response.status(200).send({ message: "User deleted successfully" });
            } else {
                response.status(404).send({ message: "User not found" });
            }
        })
        .catch(err => {
            console.log("Error in deleting user", err);
            response.status(500).send({ message: "Error in deleting user", error: err.message });
        });
});
module.exports = vueApi;