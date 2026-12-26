// const { allUserGetController } = require("./user.controller");
// express = require("express");

import { allUserGetController } from "./user.controller.js";
import express from "express"

let userRouter = express.Router();

userRouter.get("/", allUserGetController);

export {userRouter};
// module.exports = userRouter;
