console.log("Starting a new project");

const express = require('express');

const app = express();

app.use("/test", (req, res) => {
    res.send("Hello from test server");
});

app.use("/hello", (req, res) => {
    res.send("hello hello hello");
});

app.use("/", (req, res) => {
    res.send("Hello from the server");
});

app.listen(3000, ()=> {
    console.log("Server is successfully running on the PORT 3000");
})