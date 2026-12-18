const express = require("express");
const app = express();
const port = 3000;
const users = require("./routes/users");
const posts = require("./routes/posts");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true
};

app.use(session(sessionOptions));
app.use(flash());

// Fixed: (req, res, next) order and added next()
app.use((req, res, next) => {
    res.locals.succmsg = req.flash("success");
    res.locals.errmsg = req.flash("error");
    next();
});

app.get("/test", (req, res) => {
    res.send("test successful");
});

app.get("/register", (req, res) => {
    let { name = "levish" } = req.query;
    req.session.name = name;

    if (name === "levish") {
        req.flash("error", "user not registered! Naam daalo.");
    } else {
        req.flash("success", "user registered successfully");
    }
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", { name: req.session.name });
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});









// app.get("/reqcount",(req,res)=>{

//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count=1;
//     }
   
//     res.send(`you sent a request ${req.session.count} times`);
// });

// Start Server
// app.listen(port, () => {
//     console.log("Server is running on port 3000");
// });




// app.use(cookieParser("mysecretkey")); // Replace with your own secret key
// app.use("/users", users);
// app.use("/posts", posts);

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// app.get("/greet", (req, res) => {
//     let { name = "Guest" } = req.cookies;
//     let {age=req.cookies.age} = req.cookies;
//     res.send(`Hello, ${name} age ${age}! Welcome back!`);
// });

// app.get("/getsignedcookies", (req, res) => {
// res.cookie("color", "blue", { signed: true });
// res.send("Signed cookie has been set!");
// });
// app.get("/cookies", (req, res) => {
//     res.cookie("name", "John Doe");
//     res.cookie("age", "30" ,{ signed: true });
//     console.dir(req.cookies)
//     res.send("Cookies have been set!");
// });
// app.get("/verify", (req, res) => {
//     console.log(req.signedCookies);
//     res.send("verified cookies");
// });
// // Root Route
// app.get("/", (req, res) => {
//     res.send("Hi, I am root!");
// });