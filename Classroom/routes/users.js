// Sample Users Data

const express=require("express");
const router=express.Router();

let users = [
    { id: 1, name: "Rahul", email: "rahul@example.com" },
    { id: 2, name: "Priya", email: "priya@example.com" }
];

// Index - Get all users
router.get("/", (req, res) => {
    res.send(users);
});

// Create - Add a new user
router.post("/", (req, res) => {
    let { name, email } = req.body;
    users.push({ id: users.length + 1, name, email });
    res.send(users);
});

// Edit - Update a user
router.put("/:id", (req, res) => {
    let { id } = req.params;
    let user = users.find((u) => u.id == id);
    user.name = req.body.name;
    user.email = req.body.email;
    res.send(users);
});

// Delete - Remove a user
router.delete("/:id", (req, res) => {
    let { id } = req.params;
    users = users.filter((u) => u.id != id);
    res.send(users);
});
module.exports=router;