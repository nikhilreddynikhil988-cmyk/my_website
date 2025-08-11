const exp = require("express");
const reactApi = exp.Router();
reactApi.use(exp.json());

// Get all users
reactApi.get('/get-users', (request, response) => {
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
            response.status(500).send({ message: "Error in fetching users", error: err.message });
        });
});
// Get user by id
reactApi.get('/get-users/:id', (request, response) => {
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

// Update user
reactApi.put("/update-user", (request, response) => {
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
reactApi.delete("/delete-user/:id", (request, response) => {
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

module.exports = reactApi;