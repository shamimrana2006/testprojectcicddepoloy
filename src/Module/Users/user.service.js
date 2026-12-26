// let users = require("./../../Dummy.json");
import users from "./../../Dummy.json" with { type: "json" };

let allUserGetting = () => {
  return users;
};

export { allUserGetting };
// module.exports = { allUserGetting };
