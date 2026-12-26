// const userRouter = require("./Module/Users/user.Rout");
// express = require("express");

import {userRouter} from "./Module/Users/user.Rout.js"
import express from "express"

let mainRouter = express.Router();

mainRouter.use("/users", userRouter);

export {mainRouter};
// module.exports = mainRouter;
