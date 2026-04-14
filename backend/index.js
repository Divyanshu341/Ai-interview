//! create an express server and check if it's working
import dotenv from "dotenv";
import connectDB from "./config/database-config.js";
dotenv.config(); // to read the .env file and make the variables available in process.env
import express from "express";
import cors from "cors";   // cross-origin resource sharing - to allow frontend and backend to communicate with each other 
// 1) we are importing express module which we installed using npm i
connectDB(); // connect to MongoDB

import userRoutes from "./routes/auth-route.js";

// 2) call/invoke the function
let app = express(); // object = {listen}

app.use(cors({
    origin: "*",// allow only this origin to access the backend
}));
app.use(express.urlencoded({ extened : true})); // to parse the data coming from frontend in req.body
app.use(express.json()); // to parse the data coming from frontend in req.body

app.use("/api/auth", userRoutes); 

// 4) declare routes -> app.http_method('endpoint', callback)

app.get("/", (req, res) => {
  // req, res -> object
  //   res.send("welcome");
  //   res.json({
  //     success: true,
  //     message: "okay",
  //     data: { userName: "abc" },
  //   });

  res.status(500).json({
    // 500 internal server error
    success: false,
    message: "error occurred",
    err: { name: "some error" },
  });
});

app.get("/about",(req,res) =>{
    res.status(122).json({message: "hi"});

});


// 3) assign a port number to our server
app.listen(9001, () => {
  console.log("Server Started.....");
});
// app.listen(PORT_NUMBER, callback)

//! to check if the server is running, in cmd(git bash), goto backend folder and type "npx nodemon index.js"
// open browser -> localhost:PORT_NUMBER and press enter

// https://nodejs.org/en/ (/) =>  this is base url
// https://nodejs.org/en/blog => /blog is one endpoint
// https://nodejs.org/en/download

// https://github.com/Sarvesh-1999/NIGHT-CODING-MARATHON

