
// const express = require("express")
// const mainRouter = require("./src/Router")

import express from "express"
import {mainRouter} from "./src/Router.js"

const app = express()



app.use(mainRouter)



export {app}
// module.exports = {app}