// const { app } = require("./app");
// require("dotenv").config();

import mongoose, { mongo } from "mongoose";
import { app } from "./app.js";
import dotenv from "dotenv";

dotenv.config();

let port = process.env.PORT || 5000;

app.listen(port, async () => {
 
  console.log(`server is runnig at http://localhost:${port}`);
});
