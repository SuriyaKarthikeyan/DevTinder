console.log("Starting a new project");

const express = require('express');

const app = express();

app.use("/user", (req, res) => {
    res.send("Hello from test server");
});

app.get("/user", (req,res)=> {
    res.send("get data");
});

app.post("/user", (req,res) => {
    res.send({firstName: "Akshay", lastName: "Saini"});
});

app.delete("/user", (req,res) => {
    res.send("data deleted successfully");
});

app.patch("/user", (req,res) => {
    res.send("data updated successfully");
});





app.listen(3000, ()=> {
    console.log("Server is successfully running on the PORT 3000");
})