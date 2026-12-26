// const { allUserGetting } = require("./user.service");
import {allUserGetting} from "./user.service.js"

let allUserGetController = (req, res) => {

    let users = allUserGetting()
  res.json(users);
};

export { allUserGetController };
// module.exports = { allUserGetController };
