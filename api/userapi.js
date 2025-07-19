const exp = require("express");
const userApi = exp.Router();
userApi.use(exp.json());
userApi.get('/get-users',  (request, response) => {
      const userCollection = request.app.get("userCollection");
      userCollection.find().toArray()
      .then(users => {
          if (users.length > 0) {  
               response.status(200).send(users);
          }
            else {
               response.status(404).send({ message: "No users found" });
            }
      })
      .catch(err => {
          console.log("Error in fetching users", err);
          response.status(500).send({ message: "Error in fetching users", error: err.message });
      });

    
});
userApi.get('/get-users/:id', (request, response) => {
const userCollection = request.app.get("userCollection");
const userId = Number(request.params.id);
   userCollection.findOne({ id: userId })
   .then(user => {
       if (user) {
             response.status(200).send(user);
       }
         else {
             response.status(404).send({ message: "User not found" });
         }
   })
   .catch(err => {
       console.log("Error in fetching user", err);
       response.status(500).send({ message: "Error in fetching user", error: err.message });
   }  
);
   
});
userApi.post("/create-user", async (request, response) => {
    const userCollection = request.app.get("userCollection");
    const newuser = request.body;

    try {
        // Check for existing user by id or email
        const existingUser = await userCollection.findOne({
            $or: [{ id: newuser.id }, { email: newuser.email }]
        });

        if (existingUser) {
            return response.status(409).send({ message: "User with this id or email already exists" });
        }

        // Insert new user if not found
        await userCollection.insertOne(newuser);
        response.status(201).send({ message: "User created successfully" });
    } catch (err) {
        console.log("Error in creating user", err);
        response.status(500).send({ message: "Error in creating user", error: err.message });
    }
});
userApi.put("/update-user", (request, response) => {
const userCollection = request.app.get("userCollection");
const modifieduser = request.body;
userCollection.updateOne({ id: modifieduser.id }, { $set: modifieduser })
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
})
});
userApi.delete("/delete-user/:id", (request, response) => {
const userCollection = request.app.get("userCollection");
const userId = Number(request.params.id); 
userCollection.deleteOne({ id: userId })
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
})
    
});

module.exports = userApi;