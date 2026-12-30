console.log("Starting a new project");

const express = require('express');

const app = express();

// app.use("/user", (req, res) => {
//     res.send("Hello from test server");
// });

// app.get("/user", (req,res)=> {
//     res.send("get data");
// });

// app.get("/user", (req,res) => {
//     console.log(req.query);
//     res.send("get data query");
// });

// app.post("/user", (req,res) => {
//     res.send({firstName: "Akshay", lastName: "Saini"});
// });

// app.delete("/user", (req,res) => {
//     res.send("data deleted successfully");
// });

// app.patch("/user", (req,res) => {
//     res.send("data updated successfully");
// });


app.use("/", (req, res, next) => {
    console.log("user1");
    res.send("Response1");
    next();
});

app.get("/user", (req, res, next)=> {
    console.log("user2");
    next();
},
(req, res, next)=> {
    console.log("user3");
    next();
},
(req, res, next)=> {
    console.log("user4");
    res.send("Response4");
})


app.listen(3000, ()=> {
    console.log("Server is successfully running on the PORT 3000");
})