
// Sample Posts Data
const express=require("express");
const router=express.Router();

let posts = [
    { id: 1, title: "First Post", content: "Hello world" },
    { id: 2, title: "Second Post", content: "Express is easy" }
];

// Index - Get all posts
router.get("/", (req, res) => {
    res.send(posts);
});

// Create - Add a new post
router.post("/  ", (req, res) => {
    let { title, content } = req.body;
    posts.push({ id: posts.length + 1, title, content });
    res.send(posts);
});

// Edit - Update a post
router.put("/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id == id);
    post.title = req.body.title;
    post.content = req.body.content;
    res.send(posts);
});

// Delete - Remove a post
router.delete("/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id != id);
    res.send(posts);
});
module.exports=router;